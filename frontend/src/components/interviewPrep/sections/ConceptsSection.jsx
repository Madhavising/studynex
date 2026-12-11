import React from "react";
import { motion } from "framer-motion";

const ConceptsSection = ({ interviewConcepts = [] }) => (
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="p-6 rounded-2xl border border-gray-800 bg-gray-900 space-y-6"
  >
    <h2 className="text-2xl font-semibold">
      Commonly Asked Array Interview Questions
    </h2>

    {interviewConcepts.map((item, i) => (
      <div
        key={i}
        className="p-4 rounded-lg bg-gray-800 hover:bg-gray-700 transition shadow-sm"
      >
        <p className="font-medium text-gray-200">
          Q{i + 1}. {item.question}
        </p>
        <p className="text-gray-400 mt-1">{item.answer}</p>
      </div>
    ))}
  </motion.section>
);

export default ConceptsSection;
