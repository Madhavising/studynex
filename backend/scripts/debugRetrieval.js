// Usage: node scripts/debugRetrieval.js <courseId> "what is react"
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const { store, collection, EMBED_MODEL } = require('../services/ai/retrieval/vectorStore');

(async () => {
  const [courseId, question = 'what is react'] = process.argv.slice(2);
  await mongoose.connect(process.env.MONGO_URI);

  const sample = await collection().findOne({}, { projection: { embedding: 0 } });
  console.log('\n1. Top-level keys of one document:', Object.keys(sample));
  console.log('   Sample:', JSON.stringify(sample).slice(0, 300), '\n');

  console.log('2. Documents where courseId matches (top level):',
    await collection().countDocuments({ courseId: String(courseId) }));
  console.log('   Documents where embedModel matches:',
    await collection().countDocuments({ embedModel: EMBED_MODEL }), '\n');

  const noFilter = await store().similaritySearchWithScore(question, 5);
  console.log('3. Search WITHOUT filter (raw Atlas scores):');
  noFilter.forEach(([d, s]) => console.log(`   ${s.toFixed(3)}  ${d.pageContent.slice(0, 70)}`));

  const withFilter = await store().similaritySearchWithScore(question, 5, {
    preFilter: { courseId: { $eq: String(courseId) }, embedModel: { $eq: EMBED_MODEL } },
  });
  console.log('\n4. Search WITH filter:', withFilter.length, 'results');
  withFilter.forEach(([d, s]) => console.log(`   ${s.toFixed(3)}  ${d.pageContent.slice(0, 70)}`));

  await mongoose.disconnect();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});