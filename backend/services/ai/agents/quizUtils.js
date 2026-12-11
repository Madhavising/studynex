const AppError = require('../../../utils/AppError');

// Takes up to `budget` characters from across the WHOLE text, not just the start,
// so the questions cover the full lesson. Long text is sampled in evenly spaced windows.
const sampleMaterial = (text, budget = 9000, windows = 5) => {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= budget) return clean;

  const size = Math.floor(budget / windows);
  const step = (clean.length - size) / (windows - 1);
  const parts = [];

  for (let i = 0; i < windows; i++) {
    let start = Math.round(i * step);
    let end = start + size;
    // Move to word boundaries so no word is cut in half
    if (start > 0) {
      const s = clean.indexOf(' ', start);
      if (s !== -1 && s < end) start = s + 1;
    }
    if (end < clean.length) {
      const e = clean.lastIndexOf(' ', end);
      if (e > start) end = e;
    }
    parts.push(clean.slice(start, end));
  }
  return parts.join(' [...] ');
};

// Options get shuffled, so a question that points at other options ("all of the above",
// "both A and B") would become wrong. Those questions are dropped instead.
const POINTS_AT_OTHER_OPTIONS =
  /\b(all|none|both|neither)\s+of\s+the\s+(above|options|answers)\b|\b(a|b|c|d)\s+and\s+(a|b|c|d)\b|\boption\s+[a-d]\b|\ball\s+(the\s+)?above\b/i;

// Random shuffle, so the correct answer isn't always in the same position
const shuffleOptions = ({ questionText, options, correct }) => {
  const idx = options.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return { questionText, options: idx.map((i) => options[i]), correctOptionIndex: idx.indexOf(correct) };
};

const cleanQuestions = (questions, max) => {
  const seen = new Set();
  const out = [];

  for (const q of questions) {
    const questionText = String(q.questionText || '').trim();
    const options = (Array.isArray(q.options) ? q.options : []).map((o) => String(o).trim());
    const correct = Number(q.correctOptionIndex);

    if (!questionText || options.length !== 4 || options.some((o) => !o)) continue;
    if (!Number.isInteger(correct) || correct < 0 || correct > 3) continue;
    if (new Set(options.map((o) => o.toLowerCase())).size !== 4) continue; // duplicate options
    if (options.some((o) => POINTS_AT_OTHER_OPTIONS.test(o))) continue;

    const key = questionText.toLowerCase();
    if (seen.has(key)) continue; // duplicate question
    seen.add(key);

    out.push(shuffleOptions({ questionText, options, correct }));
  }

  if (out.length === 0) {
    throw new AppError('The AI did not produce any usable questions. Please try again.', 502);
  }
  return out.slice(0, max);
};

module.exports = { sampleMaterial, shuffleOptions, cleanQuestions };