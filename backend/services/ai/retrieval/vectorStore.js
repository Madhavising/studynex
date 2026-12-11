const mongoose = require('mongoose');
const { Embeddings } = require('@langchain/core/embeddings');
const { OllamaEmbeddings } = require('@langchain/ollama');
const { MongoDBAtlasVectorSearch } = require('@langchain/mongodb');

const EMBED_MODEL = process.env.OLLAMA_EMBED_MODEL || 'nomic-embed-text';
const EMBED_DIMENSIONS = 768; // nomic-embed-text
const COLLECTION = 'course_chunks';
const INDEX_NAME = 'course_chunks_vector';
const EMBED_BATCH = 16;
const MIN_COSINE = Number(process.env.AI_MIN_COSINE) || 0.45;

class NomicEmbeddings extends Embeddings {
  constructor() {
    super({});
    this.ollama = new OllamaEmbeddings({
      baseUrl: process.env.OLLAMA_URL || 'http://127.0.0.1:11434',
      model: EMBED_MODEL,
    });
  }

  async embedDocuments(texts) {
    const out = [];
    for (let i = 0; i < texts.length; i += EMBED_BATCH) {
      const batch = texts.slice(i, i + EMBED_BATCH).map((t) => `search_document: ${t}`);
      out.push(...(await this.ollama.embedDocuments(batch)));
    }
    return out;
  }

  async embedQuery(text) {
    return this.ollama.embedQuery(`search_query: ${text}`);
  }
}

const embeddings = new NomicEmbeddings();
const collection = () => mongoose.connection.db.collection(COLLECTION);

let _store = null;
const store = () => {
  if (!_store) {
    _store = new MongoDBAtlasVectorSearch(embeddings, {
      collection: collection(),
      indexName: INDEX_NAME,
      textKey: 'text',
      embeddingKey: 'embedding',
    });
  }
  return _store;
};

// Atlas reports cosine similarity as (1 + cos) / 2, so convert back to cosine for the threshold
const toCosine = (score) => 2 * score - 1;

const retrieve = async (courseId, question, k = 5) => {
  const results = await store().similaritySearchWithScore(question, k, {
    preFilter: {
      courseId: { $eq: String(courseId) },
      embedModel: { $eq: EMBED_MODEL },
    },
  });

  const hits = results
    .map(([doc, score]) => ({ doc, cosine: toCosine(score) }))
    .filter((h) => h.cosine >= MIN_COSINE);

  return { hits, bestCosine: results.length ? toCosine(results[0][1]) : 0 };
};

// Creates the Atlas Vector Search index once. Atlas needs about a minute before it can be queried.
const ensureVectorIndex = async () => {
  const existing = await collection().listSearchIndexes(INDEX_NAME).toArray();
  if (existing.length) return 'exists';
  await collection().createSearchIndex({
    name: INDEX_NAME,
    type: 'vectorSearch',
    definition: {
      fields: [
        { type: 'vector', path: 'embedding', numDimensions: EMBED_DIMENSIONS, similarity: 'cosine' },
        { type: 'filter', path: 'courseId' },
        { type: 'filter', path: 'embedModel' },
      ],
    },
  });
  return 'created';
};

module.exports = { embeddings, store, collection, retrieve, ensureVectorIndex, EMBED_MODEL };