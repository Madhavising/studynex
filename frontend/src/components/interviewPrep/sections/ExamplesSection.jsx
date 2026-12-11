import React from "react";
import { motion } from "framer-motion";

const ExamplesSection = ({ examples }) => (
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: 0.2 }}
    className="p-6 rounded-2xl border border-gray-800 bg-gray-900 space-y-4"
  >
    <h2 className="text-2xl font-semibold">Examples</h2>
    {examples.map((ex, i) => (
      <div
        key={i}
        className="p-4 rounded-md bg-gray-800 hover:bg-gray-700 transition shadow-sm"
      >
        <p className="font-medium text-gray-200">{ex.title}</p>
        <pre className="bg-gray-900 p-3 rounded-md overflow-x-auto text-green-400">
          <code>{ex.code}</code>
        </pre>
      </div>
    ))}
  </motion.section>
);

export default ExamplesSection;
