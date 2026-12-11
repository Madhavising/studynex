const AppError = require('../../../utils/AppError');
const { ChatOllama } = require('@langchain/ollama');
const { ChatOpenAI } = require('@langchain/openai');
const { MODELS } = require('../../../config/aiModels');

const COOLDOWN_MS = 60 * 1000;
const FAILURES_BEFORE_COOLDOWN = 2;
const health = new Map();      // modelId -> { failures, cooldownUntil, lastError }
const modelCache = new Map();  // reuse client instances instead of creating one per request

// Rough estimate (about 4 characters per token). Used to avoid sending prompts a model can't hold.
const estimateTokens = (text) => Math.ceil(String(text).length / 4);

const getChatModel = (cfg, { maxTokens, temperature }) => {
  const key = `${cfg.id}|${maxTokens}|${temperature}`;
  if (!modelCache.has(key)) {
    const model =
      cfg.provider === 'ollama'
        ? new ChatOllama({
            baseUrl: process.env.OLLAMA_URL || 'http://127.0.0.1:11434',
            model: cfg.model,
            numCtx: cfg.contextWindow, // fixed per model: changing it reloads the model
            numPredict: maxTokens,
            temperature,
            keepAlive: process.env.OLLAMA_KEEP_ALIVE || '30m',
          })
        : new ChatOpenAI({
            model: cfg.model,
            apiKey: process.env[cfg.apiKeyEnv],
            configuration: { baseURL: cfg.baseUrl },
            maxTokens,
            temperature,
            maxRetries: 0, // the fallback loop handles retries, so no duplicate paid calls
          });
    modelCache.set(key, model);
  }
  return modelCache.get(key);
};

const classify = (err) => {
  const msg = String(err.message || '').toLowerCase();
  // Checked first: parse errors quote the model's own text, which could contain any keyword below
  if (err.name === 'OutputParserException' || /failed to parse|invalid json|unexpected token/.test(msg)) {
    return 'bad_output';
  }
  if (err.status === 429 || msg.includes('rate limit')) return 'rate_limit';
  if (err.status === 504 || msg === 'timeout' || err.name === 'AbortError' || err.name === 'TimeoutError') {
    return 'timeout';
  }
  if (err.cause?.code === 'ECONNREFUSED' || msg.includes('fetch failed')) return 'unreachable';
  if (msg.includes('does not support tools')) return 'no_tools';
  if (/context|too long|exceed/.test(msg)) return 'context_overflow';
  return 'error';
};

const isCoolingDown = (id) => (health.get(id)?.cooldownUntil || 0) > Date.now();

const markSuccess = (id) =>
  health.set(id, { failures: 0, cooldownUntil: 0, lastError: health.get(id)?.lastError || null });

const markFailure = (id, reason, message) => {
  const h = health.get(id) || { failures: 0 };
  h.lastError = `${reason}: ${String(message).slice(0, 200)}`;
  // One unreadable reply says nothing about the model's health, so it never triggers a cooldown
  if (reason === 'bad_output') {
    health.set(id, h);
    return;
  }
  h.failures += 1;
  if (reason === 'no_tools') h.cooldownUntil = Date.now() + 24 * 60 * 60 * 1000;
  else if (reason === 'rate_limit' || reason === 'unreachable' || h.failures >= FAILURES_BEFORE_COOLDOWN) {
    h.cooldownUntil = Date.now() + COOLDOWN_MS;
    h.failures = 0;
  }
  health.set(id, h);
};

// Models that can serve this request, in priority order. The user's choice goes first.
const pickCandidates = ({ preferredModelId, needsTools, promptTokens, maxTokens }) =>
  MODELS.filter(
    (m) =>
      (!needsTools || m.supportsTools) &&
      (m.provider === 'ollama' || Boolean(process.env[m.apiKeyEnv])) &&
      promptTokens + maxTokens <= m.contextWindow
  ).sort((a, b) => {
    if (a.id === preferredModelId) return -1;
    if (b.id === preferredModelId) return 1;
    return a.priority - b.priority;
  });

// Runs a LangChain runnable on the first healthy model that can take the prompt
const runWithFallback = async ({
  input, make, promptText = '', needsTools = false, maxTokens = 512, temperature = 0.2, preferredModelId,
  timeoutMs = 120_000,
}) => {
  const candidates = pickCandidates({
    preferredModelId,
    needsTools,
    promptTokens: estimateTokens(promptText),
    maxTokens,
  });
  const attempts = [];

  for (const cfg of candidates) {
    if (isCoolingDown(cfg.id)) {
      attempts.push({ model: cfg.id, skipped: 'cooldown' });
      continue;
    }
    try {
      const model = getChatModel(cfg, { maxTokens, temperature });
      const runnable = make ? make(model) : model;
      // A hung model must not hang the request forever
      const output = await runnable.invoke(input, { signal: AbortSignal.timeout(timeoutMs) });
      markSuccess(cfg.id);
      return {
        output,
        model: cfg.id,
        fellBackFrom: attempts.filter((a) => a.error || a.skipped).map((a) => a.model),
      };
    } catch (err) {
      const reason = classify(err);
      markFailure(cfg.id, reason, err.message);
      attempts.push({ model: cfg.id, error: reason });
      console.warn(`[ai] ${cfg.id} failed (${reason}); trying next model`);
    }
  }

  // Say what really happened. `reason` lets callers react (the quiz agent stops early if Ollama is down).
  const failed = attempts.filter((a) => a.error);
  let reason = 'unavailable';
  let message = 'All AI models are busy or unavailable. Please try again shortly.';
  let status = 503;

  if (candidates.length === 0) {
    reason = 'no_candidate';
    message = 'No configured AI model can handle this request (the prompt is too large, or no model supports it).';
  } else if (failed.length > 0 && failed.every((a) => a.error === 'unreachable')) {
    reason = 'unreachable';
    message = 'The AI service is not running. Start Ollama and try again.';
  } else if (failed.length > 0 && failed.every((a) => a.error === 'bad_output')) {
    reason = 'bad_output';
    message = 'The AI returned a reply that could not be read. Please try again, or ask for fewer questions.';
    status = 502;
  } else if (failed.length > 0 && failed.every((a) => a.error === 'timeout')) {
    reason = 'timeout';
    message = 'The AI took too long to respond. Try again, or ask for fewer questions.';
    status = 504;
  }

  throw Object.assign(new AppError(message, status), { reason });
};

// For the admin/student UI. Never includes API keys.
const getModelStatus = () =>
  MODELS.map((m) => ({
    id: m.id,
    model: m.model,
    provider: m.provider,
    supportsTools: m.supportsTools,
    contextWindow: m.contextWindow,
    available: m.provider === 'ollama' || Boolean(process.env[m.apiKeyEnv]),
    coolingDown: isCoolingDown(m.id),
    lastError: health.get(m.id)?.lastError || null,
  }));

module.exports = {
  runWithFallback,
  pickCandidates,
  getChatModel,
  estimateTokens,
  isCoolingDown,
  markSuccess,
  markFailure,
  classify,
  getModelStatus,
  MODELS,
};