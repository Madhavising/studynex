// Usage: node scripts/evalRetrieval.js   (set EVAL_COURSE_ID in .env first)
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const { retrieve } = require('../services/ai/retrieval/retriever');

// Question -> the lesson title that should contain the answer
const GOLDEN = [
  { question: 'What is a refresh token?', expectedLesson: 'Authentication' },
  // add 10-20 pairs from your own course
];
const K = 5;

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  let hits = 0;
  let mrr = 0;

  for (const g of GOLDEN) {
    // minSimilarity 0 measures ranking only, not the refusal threshold
    const { hits: top } = await retrieve(process.env.EVAL_COURSE_ID, g.question, { k: K, minSimilarity: 0 });
    const rank = top.findIndex((h) => h.lessonTitle === g.expectedLesson);
    if (rank !== -1) {
      hits++;
      mrr += 1 / (rank + 1);
    }
    console.log(rank === -1 ? 'MISS ' : `HIT@${rank + 1}`, '-', g.question);
  }

  console.log(`Recall@${K}: ${((hits / GOLDEN.length) * 100).toFixed(0)}%   MRR: ${(mrr / GOLDEN.length).toFixed(2)}`);
  await mongoose.disconnect();
})();