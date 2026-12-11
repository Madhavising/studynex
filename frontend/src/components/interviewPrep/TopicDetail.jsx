import React from "react";
import { motion } from "framer-motion";
import { Gauge, BookOpen, Building2, PlayCircle } from "lucide-react";

const TopicDetail = ({ topic }) => {
  return (
    <div className="space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-3"
      >
        <h1 className="text-3xl font-bold">{topic.title}</h1>
        <p className="text-gray-400 max-w-3xl">{topic.description}</p>
      </motion.div>

      {/* Meta Info */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl border border-gray-800 bg-gray-900 flex items-center gap-3">
          <Gauge className="text-indigo-400" />
          <div>
            <p className="text-sm text-gray-400">Difficulty</p>
            <p className="font-semibold">{topic.difficulty}</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-gray-800 bg-gray-900 flex items-center gap-3">
          <BookOpen className="text-green-400" />
          <div>
            <p className="text-sm text-gray-400">Importance</p>
            <p className="font-semibold">{topic.importance || "High"}</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-gray-800 bg-gray-900 flex items-center gap-3">
          <Building2 className="text-orange-400" />
          <div>
            <p className="text-sm text-gray-400">Asked In</p>
            <p className="font-semibold">
              {topic.companies?.length ? "Top Companies" : "N/A"}
            </p>
          </div>
        </div>

      </div>

      {/* Companies */}
      {topic.companies && topic.companies.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {topic.companies.map((company, index) => (
            <span
              key={index}
              className="px-3 py-1 text-sm rounded-full bg-gray-900 border border-gray-700 text-gray-300"
            >
              {company}
            </span>
          ))}
        </div>
      )}

      {/* Learning Flow */}
      <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900">
        <h2 className="text-xl font-semibold mb-4">Learning Flow</h2>
        <ol className="list-decimal list-inside space-y-1 text-gray-300">
          <li>Theory & Basics</li>
          <li>Solved Examples</li>
          <li>Practice Questions</li>
          <li>Company-Wise Questions</li>
          <li>Interview Questions</li>
          <li>MCQs & Readiness Score</li>
        </ol>
      </div>

      {/* CTA */}
      <div className="flex justify-start">
        <button className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium bg-indigo-600 hover:bg-indigo-700 transition">
          <PlayCircle className="w-5 h-5" />
          Start Learning
        </button>
      </div>
    </div>
  );
};

export default TopicDetail;
