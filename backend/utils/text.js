// const fs = require('fs/promises');
// const pdfParse = require('pdf-parse');

// const extractPdfText = async (filePath) => {
//   const buffer = await fs.readFile(filePath);
//   const data = await pdfParse(buffer);
//   return data.text || '';
// };

// // Splits long text into overlapping pieces, so an answer isn't cut off at a boundary
// const chunkText = (text, size = 800, overlap = 120) => {
//   const clean = String(text).replace(/\s+/g, ' ').trim();
//   const chunks = [];
//   if (!clean) return chunks;

//   for (let start = 0; start < clean.length; start += size - overlap) {
//     chunks.push(clean.slice(start, start + size));
//     if (start + size >= clean.length) break;
//   }
//   return chunks;
// };

// // How similar two vectors are (1 = identical direction)
// const cosine = (a, b) => {
//   let dot = 0;
//   let na = 0;
//   let nb = 0;
//   for (let i = 0; i < a.length; i++) {
//     dot += a[i] * b[i];
//     na += a[i] * a[i];
//     nb += b[i] * b[i];
//   }
//   return dot / (Math.sqrt(na) * Math.sqrt(nb) || 1);
// };

// module.exports = { extractPdfText, chunkText, cosine };

const fs = require('fs/promises');
const pdfParse = require('pdf-parse');

const extractPdfText = async (filePath) => {
  const buffer = await fs.readFile(filePath);
  const data = await pdfParse(buffer);
  return data.text || '';
};

module.exports = { extractPdfText };