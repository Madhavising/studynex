import { useNavigate } from "react-router-dom";
import { interviewTopics } from "../data/interviewTopics";

const InterviewPrep = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Page Header */}
        <div className="space-y-3">
          <h1 className="text-3xl font-bold">Interview Preparation</h1>
          <p className="text-gray-400 max-w-3xl">
            Prepare for coding interviews using a structured, topic-wise
            approach followed by top companies. This section is designed exactly
            the way interviewers expect candidates to prepare.
          </p>
        </div>

        {/* What is DSA */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3">
          <h2 className="text-xl font-semibold">
            What is Data Structures & Algorithms?
          </h2>
          <p className="text-gray-400">
            Data Structures are specialized ways of organizing and storing data
            so that it can be accessed and modified efficiently. Algorithms are
            step-by-step procedures used to solve problems using these data
            structures.
          </p>
          <p className="text-gray-400">
            Strong knowledge of DSA helps you write optimized code and is a key
            requirement for technical interviews.
          </p>
        </div>

        {/* Why Interview Prep */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3">
          <h2 className="text-xl font-semibold">
            Why Interview-Focused Preparation?
          </h2>
          <ul className="list-disc list-inside text-gray-400 space-y-1">
            <li>Most companies test problem-solving skills, not just theory</li>
            <li>Topics are repeated across multiple companies</li>
            <li>Understanding time & space complexity is critical</li>
            <li>Helps crack online tests and technical interviews</li>
          </ul>
        </div>

        {/* How to Use */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3">
          <h2 className="text-xl font-semibold">How to Use This Section</h2>
          <ol className="list-decimal list-inside text-gray-400 space-y-1">
            <li>Select a topic from the list below</li>
            <li>Learn theory and core concepts</li>
            <li>Coding problems</li>
            <li>Revise interview questions & MCQs</li>
          </ol>
        </div>

        {/* Topics Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Topics</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {interviewTopics.map((topic) => (
              <div
                key={topic.id}
                onClick={() => navigate(`/interview-preparation/${topic.id}`)}
                className="cursor-pointer p-5 rounded-2xl
                           bg-gray-900 border border-gray-800
                           hover:border-indigo-500 hover:bg-gray-900/80
                           transition"
              >
                <h3 className="text-xl font-semibold">{topic.title}</h3>
                <p className="text-gray-400 text-sm mt-2">
                  {topic.description}
                </p>
                <p className="text-sm mt-3 text-indigo-400">
                  {topic.difficulty}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPrep;
