// Usage: node scripts/setupAi.js   (run once, before re-indexing)
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const { ensureVectorIndex, collection } = require('../services/ai/retrieval/vectorStore');
const { ensureTtlIndex } = require('../services/ai/rag/answerCache');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await collection().createIndex({ hash: 1 }); // also creates the collection
  console.log('Vector index:', await ensureVectorIndex());
  await ensureTtlIndex();
  console.log('Done. Atlas takes about a minute to build the vector index. Then re-index your courses.');
  await mongoose.disconnect();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});