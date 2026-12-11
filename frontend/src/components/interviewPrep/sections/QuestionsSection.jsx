import React from "react";
import { motion } from "framer-motion";

const QuestionsSection = ({ qaList = [] }) => {
  if (!qaList || qaList.length === 0) return null; 

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="p-6 rounded-2xl border border-gray-800 bg-gray-900 space-y-4"
    >
      <h2 className="text-2xl font-semibold">Company-wise Interview Q&A</h2>

      {qaList.map((qa, i) => (
        <div
          key={i}
          className="p-4 rounded-lg bg-gray-800 hover:bg-gray-700 transition shadow-sm"
        >
          <p className="font-medium text-gray-200">Q: {qa.question}</p>
          <p className="text-gray-400 mt-1">A: {qa.answer}</p>
          <p className="text-gray-500 mt-1 text-sm">
            Asked in: {qa.company?.join(", ")}
          </p>
        </div>
      ))}
    </motion.section>
  );
};

export default QuestionsSection;
