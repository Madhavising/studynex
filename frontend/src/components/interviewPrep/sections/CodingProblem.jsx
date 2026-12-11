import React, { useState } from "react";
import { motion } from "framer-motion";

const CodingProblem = ({ questions = { easy: [], medium: [], hard: [] } }) => {
  const [activeLevel, setActiveLevel] = useState("easy");

  const levels = ["easy", "medium", "hard"];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="p-6 rounded-2xl border border-gray-800 bg-gray-900 space-y-6"
    >
      <h2 className="text-2xl font-semibold text-white">Coding Questions</h2>

      {/* Tabs */}
      <div className="flex gap-3">
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => setActiveLevel(level)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition
              ${
                activeLevel === level
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
          >
            {level.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Questions */}
      <div className="space-y-4">
        {questions[activeLevel].map((q, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 rounded-xl bg-gray-800 border border-gray-700"
          >
            <p className="text-gray-200 font-medium">
              Q{i + 1}. {q.question}
            </p>

            <div className="mt-2 text-gray-400">
              <span className="font-semibold text-gray-300">Answer:</span>{" "}
              {q.answer}
            </div>

            {q.company && (
              <div className="mt-2 text-sm text-gray-500">
                <span className="font-semibold">Asked in:</span>{" "}
                {q.company.join(", ")}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default CodingProblem;
