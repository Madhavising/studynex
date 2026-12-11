const path = require('path');
const crypto = require('crypto');
const { PDFLoader } = require('@langchain/community/document_loaders/fs/pdf');
const { RecursiveCharacterTextSplitter } = require('@langchain/textsplitters');
const { Document } = require('@langchain/core/documents');
const { embeddings, store, collection, EMBED_MODEL } = require('../retrieval/vectorStore');
const { invalidateAnswers } = require('../rag/answerCache');

const CHUNK_VERSION = 'v3';
const BACKEND_ROOT = path.join(__dirname, '..', '..', '..');
// About 250 tokens per chunk, 15% overlap. Splits on paragraphs and sentences first.
const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 1000, chunkOverlap: 150 });
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');

const buildDocuments = async (lesson) => {
  const base = {
    courseId: String(lesson.course),
    lessonId: String(lesson._id),
    lessonTitle: lesson.title,
    embedModel: EMBED_MODEL,
  };
  const drafts = [];

  for (const t of lesson.topics || []) {
    drafts.push({
      pageContent: `${t.title}. ${t.description || ''}`.trim(),
      metadata: { ...base, source: 'topic', section: t.title, page: null },
    });
  }

  if (lesson.pdfUrl) {
    const pages = await new PDFLoader(path.join(BACKEND_ROOT, lesson.pdfUrl)).load(); // one doc per page
    const chunks = await splitter.splitDocuments(pages);
    for (const c of chunks) {
      drafts.push({
        pageContent: c.pageContent,
        metadata: { ...base, source: 'pdf', section: '', page: c.metadata.loc?.pageNumber ?? null },
      });
    }
  }

  return drafts
    .filter((d) => d.pageContent.trim())
    .map(
      (d, position) =>
        new Document({
          pageContent: d.pageContent,
          metadata: {
            ...d.metadata,
            position,
            hash: sha(`${EMBED_MODEL}|${CHUNK_VERSION}|${lesson.title}|${d.pageContent}`),
          },
        })
    );
};

const indexLesson = async (lesson) => {
  const docs = await buildDocuments(lesson);
  const coll = collection();
  const lessonId = String(lesson._id);

  if (docs.length === 0) {
    await coll.deleteMany({ lessonId });
    await invalidateAnswers(lesson.course);
    return { chunks: 0, embedded: 0, reused: 0 };
  }

  // Reuse embeddings for unchanged chunks
  const cached = await coll
    .find({ hash: { $in: docs.map((d) => d.metadata.hash) } }, { projection: { hash: 1, embedding: 1 } })
    .toArray();
  const vectorByHash = new Map(cached.map((c) => [c.hash, c.embedding]));

  const missing = docs.filter((d) => !vectorByHash.has(d.metadata.hash));
  if (missing.length) {
    const fresh = await embeddings.embedDocuments(missing.map((d) => d.pageContent));
    missing.forEach((d, i) => vectorByHash.set(d.metadata.hash, fresh[i]));
  }

  // Replace old chunks only after every new embedding succeeded
  await coll.deleteMany({ lessonId });
  await store().addVectors(
    docs.map((d) => vectorByHash.get(d.metadata.hash)),
    docs
  );
  await invalidateAnswers(lesson.course);

  return { chunks: docs.length, embedded: missing.length, reused: docs.length - missing.length };
};

module.exports = { indexLesson };