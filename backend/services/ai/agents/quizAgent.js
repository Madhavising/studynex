// const path = require('path');
// const { z } = require('zod');
// const { tool } = require('@langchain/core/tools');
// const { SystemMessage, HumanMessage } = require('@langchain/core/messages');
// const { extractPdfText } = require('../../../utils/text');
// const { runWithFallback } = require('../llm/runner');

// const BACKEND_ROOT = path.join(__dirname, '..', '..', '..');
// const LESSON_CHAR_BUDGET = 4000;

// const QuizSchema = z.object({
//   questions: z
//     .array(
//       z.object({
//         questionText: z.string().min(5),
//         options: z.array(z.string().min(1)).length(4),
//         correctOptionIndex: z.number().int().min(0).max(3),
//       })
//     )
//     .min(1),
// });

// const SYSTEM = `You write multiple-choice questions for an online course.
// Rules:
// - Test understanding, not exact wording.
// - Each question has exactly 4 distinct options and exactly one correct answer.
// - Wrong options must be plausible and based on the material.
// - Use only the lesson content you were given.`;

// const getLessonText = async (lesson) => {
//   const topics = (lesson.topics || []).map((t) => `- ${t.title}: ${t.description || ''}`).join('\n');
//   const pdf = lesson.pdfUrl ? await extractPdfText(path.join(BACKEND_ROOT, lesson.pdfUrl)) : '';
//   const material = pdf.replace(/\s+/g, ' ').slice(0, LESSON_CHAR_BUDGET);
//   return `Lesson: ${lesson.title}\nTopics:\n${topics}\n\nMaterial:\n${material}`;
// };

// // Random shuffle, so the correct answer isn't always in the same position
// const shuffleOptions = ({ questionText, options, correct }) => {
//   const idx = [0, 1, 2, 3];
//   for (let i = idx.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [idx[i], idx[j]] = [idx[j], idx[i]];
//   }
//   return { questionText, options: idx.map((i) => options[i]), correctOptionIndex: idx.indexOf(correct) };
// };

// const cleanQuestions = (questions, max) => {
//   const seen = new Set();
//   const out = [];
//   for (const q of questions) {
//     const options = q.options.map((o) => o.trim());
//     if (new Set(options.map((o) => o.toLowerCase())).size !== 4) continue;
//     const questionText = q.questionText.trim();
//     const key = questionText.toLowerCase();
//     if (seen.has(key)) continue;
//     seen.add(key);
//     out.push(shuffleOptions({ questionText, options, correct: q.correctOptionIndex }));
//   }
//   if (out.length === 0) throw new Error('No usable questions were generated.');
//   return out.slice(0, max);
// };

// const draftQuiz = async (lesson, count, { preferredModelId } = {}) => {
//   const lessonText = await getLessonText(lesson);
//   const readLesson = tool(async () => lessonText, {
//     name: 'get_lesson_content',
//     description: 'Returns the topics and material of the lesson you are writing questions for.',
//     schema: z.object({}),
//   });

//   const messages = [
//     new SystemMessage(SYSTEM),
//     new HumanMessage(`Read the lesson with the tool, then write ${count} questions for "${lesson.title}".`),
//   ];

//   // Step 1: the model reads the lesson through the tool
//   const step1 = await runWithFallback({
//     input: messages,
//     promptText: SYSTEM + lessonText,
//     needsTools: true,
//     maxTokens: 300,
//     temperature: 0.2,
//     preferredModelId,
//     make: (model) => model.bindTools([readLesson]),
//   });
//   messages.push(step1.output);
//   for (const call of step1.output.tool_calls ?? []) {
//     messages.push(await readLesson.invoke(call));
//   }

//   // Step 2: structured JSON, validated against the zod schema
//   messages.push(new HumanMessage(`Now return ONLY the ${count} questions as JSON.`));
//   const step2 = await runWithFallback({
//     input: messages,
//     promptText: SYSTEM + lessonText,
//     needsTools: false,
//     maxTokens: 2000,
//     temperature: 0.3,
//     preferredModelId,
//     make: (model) => model.withStructuredOutput(QuizSchema, { method: 'jsonSchema' }),
//   });

//   return {
//     lesson: { id: lesson._id, title: lesson.title },
//     questions: cleanQuestions(step2.output.questions, count),
//     models: [...new Set([step1.model, step2.model])],
//   };
// };

// module.exports = { draftQuiz };

const path = require('path');
const { z } = require('zod');
const { tool } = require('@langchain/core/tools');
const { SystemMessage, HumanMessage, ToolMessage } = require('@langchain/core/messages');
const AppError = require('../../../utils/AppError');
const { extractPdfText } = require('../../../utils/text');
const { runWithFallback } = require('../llm/runner');
const { sampleMaterial, cleanQuestions } = require('./quizUtils');

const BACKEND_ROOT = path.join(__dirname, '..', '..', '..');
const MATERIAL_CHAR_BUDGET = 9000; // about 2,300 tokens, sampled from the whole PDF
const TOOL_NAME = 'get_lesson_content';

// Built per request so the model can't return more questions than were asked for
const buildSchema = (count) =>
  z.object({
    questions: z
      .array(
        z.object({
          questionText: z.string().min(5),
          options: z.array(z.string().min(1)).length(4),
          correctOptionIndex: z.number().int().min(0).max(3),
        })
      )
      .min(1)
      .max(count),
  });

const SYSTEM = `You write multiple-choice questions for an online course.
Rules:
- Use ONLY the lesson content you were given. Never add outside facts.
- Test understanding, not exact wording. Cover different parts of the lesson.
- Each question has exactly 4 distinct options and exactly one correct answer.
- Wrong options must be plausible and based on the material.
- Never use options like "All of the above", "None of the above" or "Both A and B". Options are shuffled afterwards.`;

// Topics plus text sampled from across the whole PDF
const getLessonText = async (lesson) => {
  const topics = (lesson.topics || [])
    .map((t) => `- ${t.title}${t.description ? `: ${t.description}` : ''}`)
    .join('\n');

  let pdf = '';
  if (lesson.pdfUrl) {
    try {
      pdf = await extractPdfText(path.join(BACKEND_ROOT, lesson.pdfUrl));
    } catch (err) {
      console.warn(`[ai] could not read PDF for lesson ${lesson._id}: ${err.message}`);
    }
  }
  const material = sampleMaterial(pdf, MATERIAL_CHAR_BUDGET);

  // Without content the model would invent questions, so stop here
  if (!topics.trim() && !material) {
    throw new AppError(
      'This lesson has no topics or readable PDF text to write questions from. Add content first (scanned PDFs contain no text).',
      400
    );
  }

  return `Lesson: ${lesson.title}\nTopics:\n${topics || '(none)'}\n\nMaterial:\n${material || '(no PDF text)'}`;
};

// Agent: step 1 lets the model read the lesson through a tool, step 2 returns validated JSON.
// The lesson text always ends up in the conversation, even if a small model skips the tool.
const draftQuiz = async (lesson, count, { preferredModelId } = {}) => {
  const lessonText = await getLessonText(lesson);
  const readLesson = tool(async () => lessonText, {
    name: TOOL_NAME,
    description: 'Returns the topics and material of the lesson you are writing questions for.',
    schema: z.object({}),
  });

  const messages = [
    new SystemMessage(SYSTEM),
    new HumanMessage(`First read the lesson with the ${TOOL_NAME} tool. Then you will write ${count} questions about "${lesson.title}".`),
  ];
  const modelsUsed = [];
  let lessonInContext = false;

  // Step 1 (optional): tool call
  try {
    const step1 = await runWithFallback({
      input: messages,
      promptText: SYSTEM + lessonText,
      needsTools: true,
      maxTokens: 300,
      temperature: 0.2,
      timeoutMs: 60_000,
      preferredModelId,
      make: (model) => model.bindTools([readLesson]),
    });
    modelsUsed.push(step1.model);
    messages.push(step1.output);

    for (const call of step1.output.tool_calls ?? []) {
      const isLessonTool = call.name === TOOL_NAME;
      messages.push(
        new ToolMessage({
          content: isLessonTool ? lessonText : `Unknown tool: ${call.name}`,
          tool_call_id: call.id ?? `call_${Date.now()}`,
          name: call.name,
        })
      );
      if (isLessonTool) lessonInContext = true;
    }
  } catch (err) {
    if (err.reason === 'unreachable') throw err; // Ollama is down: no point trying step 2
    console.warn(`[ai] tool step skipped: ${err.message}`);
  }

  // Small models often answer without calling the tool. Put the lesson in the conversation ourselves.
  if (!lessonInContext) {
    messages.length = 2; // drop any reply that never read the lesson
    messages.push(new HumanMessage(`Lesson content:\n${lessonText}`));
  }

  // Step 2: structured output, checked against the zod schema
  messages.push(new HumanMessage(`Now return ONLY the ${count} questions as JSON, based on the lesson content above.`));
  const step2 = await runWithFallback({
    input: messages,
    promptText: SYSTEM + lessonText,
    needsTools: false,
    maxTokens: 2000,
    temperature: 0.3,
    timeoutMs: 240_000,
    preferredModelId,
    make: (model) => model.withStructuredOutput(buildSchema(count), { method: 'jsonSchema' }),
  });
  modelsUsed.push(step2.model);

  return {
    lesson: { id: lesson._id, title: lesson.title },
    questions: cleanQuestions(step2.output.questions, count),
    requested: count,
    models: [...new Set(modelsUsed)],
  };
};

module.exports = { draftQuiz };