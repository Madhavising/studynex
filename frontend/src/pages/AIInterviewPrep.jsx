import { useState } from "react";
import axios from "axios";
import { baseUrl } from "../api";

const AIInterviewPrep = () => {
  const [technology, setTechnology] = useState("");
  const [level, setLevel] = useState("");
  const [topic, setTopic] = useState("");

  const [result, setResult] = useState("");
  const [source, setSource] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!technology || !level || !topic) {
      setError("Please select technology, level and topic");
      return;
    }

    setError("");
    setResult("");
    setLoading(true);

    try {
      const res = await axios.post(`${baseUrl}/api/interview/generate`, {
        technology,
        level,
        topic,
      });

      setResult(res.data.data);
      setSource(res.data.source);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    /* Background already exists in your project */
    <div className="h-full flex items-center justify-center px-4">
      {/* Glass / Overlay Card (Dark Mode Optimized) */}
      <div className="w-full max-w-4xl bg-black/70 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-8 border border-white/10">
        {/* Heading */}
        <h1 className="text-2xl md:text-3xl font-bold text-center text-white mb-6">
          AI Interview Preparation
        </h1>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <select
            value={technology}
            onChange={(e) => setTechnology(e.target.value)}
            className="bg-black/60 text-white border border-white/20 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Technology</option>
            <option>React</option>
            <option>Node.js</option>
            <option>MongoDB</option>
            <option>JavaScript</option>
          </select>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="bg-black/60 text-white border border-white/20 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Level</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>

          <input
            type="text"
            placeholder="Enter topic (e.g. Hooks, JWT)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="bg-black/60 text-white placeholder-gray-400 border border-white/20 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Button */}
        <div className="flex justify-center">
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-2.5 rounded-xl hover:scale-105 transition-transform disabled:opacity-60 shadow-lg"
          >
            {loading ? "Generating..." : "Generate Interview Q&A"}
          </button>
        </div>

        {/* Error */}
        {error && <p className="text-red-400 text-center mt-4">{error}</p>}

        {/* Result */}
        {result && (
          <div className="mt-6 bg-black/60 border border-white/10 rounded-xl p-4 max-h-[400px] overflow-y-auto">
            <p className="text-sm text-gray-400 mb-2">
              Generated via: <b className="text-white">{source}</b>
            </p>

            <pre className="whitespace-pre-wrap text-gray-200 text-sm leading-relaxed">
              {result}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIInterviewPrep;
