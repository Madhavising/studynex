import React from "react";
import { motion } from "framer-motion";

const SyntaxSection = ({ syntax }) => (
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: 0.1 }}
    className="p-6 rounded-2xl border border-gray-800 bg-gray-900 space-y-4"
  >
    <h2 className="text-2xl font-semibold">Syntax</h2>
    {syntax.map((syn, index) => (
      <pre
        key={index}
        className="bg-gray-800 p-4 rounded-md overflow-x-auto text-green-400 shadow-sm hover:shadow-md transition"
      >
        <code>{syn.code}</code>
      </pre>
    ))}
  </motion.section>
);

export default SyntaxSection;
