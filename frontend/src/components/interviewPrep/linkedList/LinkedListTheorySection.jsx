import React from "react";
import { motion } from "framer-motion";

const LinkedListTheorySection = ({ theory }) => {
  const lines = theory.split("\n").filter((line) => line.trim() !== "");

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="p-6 rounded-2xl border border-gray-800 bg-gray-900 space-y-6"
    >
      <h2 className="text-2xl font-semibold text-white">📘 LinkedList</h2>
      {/* Text Content */}
      <div className="space-y-3 text-gray-300">
        {" "}
        {lines.map((line, index) => (
          <p key={index}>{line}</p>
        ))}{" "}
      </div>{" "}
      {/* Visual Explanation */}
      <div className="space-y-8 pt-4">
        {/* Memory Representation */}
        <div>
          <h3 className="text-lg font-semibold text-gray-200 mb-2">
            🔹 Linked List Memory Representation
          </h3>
          <img
            src="/public/assets/linkedlist/Singlelinkedlist.png"
            alt="Linked list memory representation"
            className="rounded-xl border border-gray-700 bg-gray-800 p-2 w-full max-w-3xl"
          />
          <p className="text-sm text-gray-400 mt-2">
            Linked Lists store elements in{" "}
            <span className="text-white font-medium">
              non-contiguous memory locations
            </span>
            . Each node contains data and a pointer/reference to the next node,
            allowing flexible insertion and deletion without shifting elements.
          </p>
        </div>

        {/* Indexing */}
        {/* <div>
          <h3 className="text-lg font-semibold text-gray-200 mb-2">
            🔹 Array Indexing (0-based)
          </h3>
          <img
            src="/public/assets/arrays/indexing.gif"
            alt="Array indexing"
            className="rounded-xl border border-gray-700 bg-gray-800 p-2 w-full max-w-3xl"
          />
          <p className="text-sm text-gray-400 mt-2">
            Indexing starts from{" "}
            <span className="text-white font-medium">0</span>. Example: first
            element → arr[0]
          </p>
        </div> */}

        {/* Time Complexity */}
        {/* <div>
          <h3 className="text-lg font-semibold text-gray-200 mb-2">
            🔹 Time Complexity of Array Operations
          </h3>
          <img
            src="/public/assets/arrays/time-complexity.jpg"
            alt="Array time complexity"
            className="rounded-xl border border-gray-700 bg-gray-800 p-2 w-full max-w-3xl"
          />
          <ul className="mt-3 text-sm text-gray-400 list-disc list-inside space-y-1">
            <li>
              Access: <span className="text-white">O(1)</span>
            </li>
            <li>
              Search: <span className="text-white">O(n)</span>
            </li>
            <li>
              Insertion / Deletion: <span className="text-white">O(n)</span>
            </li>
          </ul>
        </div> */}

        {/* Interview Tip */}
        <div className="p-4 rounded-xl bg-indigo-950 border border-indigo-800">
          <p className="text-indigo-300 font-medium">💡 Interview Tip</p>
          <p className="text-indigo-200 text-sm mt-1">
            In interviews, arrays are often combined with
            <span className="font-medium">
              {" "}
              two pointers, sliding window, prefix sum{" "}
            </span>
            and hashing techniques.
          </p>
        </div>
      </div>
    </motion.section>
  );
};
export default LinkedListTheorySection;
