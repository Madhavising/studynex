// Priority = fallback order. Edit this file to change models; no other code changes needed.
const MODELS = [
  { id: 'ollama-llama3.2-3b', provider: 'ollama', model: 'llama3.2:3b',
    contextWindow: 8192, supportsTools: true, priority: 1 },
  { id: 'ollama-qwen2.5-3b', provider: 'ollama', model: 'qwen2.5:3b',
    contextWindow: 8192, supportsTools: true, priority: 2 },
  { id: 'ollama-phi3.5', provider: 'ollama', model: 'phi3.5',
    contextWindow: 8192, supportsTools: false, priority: 3 },   // no tool calling: used for Q&A only
  { id: 'groq-llama3.1-8b', provider: 'openai-compat', model: 'llama-3.1-8b-instant',
    baseUrl: 'https://api.groq.com/openai/v1', apiKeyEnv: 'GROQ_API_KEY',
    contextWindow: 8192, supportsTools: true, priority: 4 },   // optional cloud fallback
];

module.exports = { MODELS };