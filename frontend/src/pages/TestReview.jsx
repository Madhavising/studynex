import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { baseUrl, authHeaders } from "../api";

const TestReview = () => {
  const { attemptId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/tests/my/history/${attemptId}`, {
          headers: authHeaders(),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Could not load this result");
        setData(json.data);
      } catch (err) {
        setError(err.message || "Could not connect to server");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [attemptId]);

  if (loading) {
    return <p className="text-center py-24 text-gray-400">Loading result...</p>;
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto mt-20 px-6 py-8 rounded-2xl bg-gray-950 border border-gray-800 text-center space-y-4">
        <p className="text-red-300">{error}</p>
        <Link to="/dashboard/tests" className="text-green-400 hover:underline">
          Back to my tests
        </Link>
      </div>
    );
  }

  const optionClass = (q, oi) => {
    if (oi === q.correctOptionIndex) return "border-green-500 bg-green-500/10";
    if (oi === q.selectedOptionIndex) return "border-red-500 bg-red-500/10";
    return "border-gray-800";
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-green-400">{data.courseTitle}</p>
          <h1 className="text-3xl font-bold">{data.testTitle}</h1>
          <p className="text-gray-400 text-sm">
            Submitted {new Date(data.submittedAt).toLocaleString()}
          </p>
        </div>
        <Link to="/dashboard/tests" className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800">
          ← My Tests
        </Link>
      </div>

      <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-gray-400 text-sm">Your score</p>
          <p className="text-4xl font-extrabold">
            {data.score}/{data.totalQuestions}
          </p>
        </div>
        <div className="text-right">
          <p className="text-gray-400 text-sm">Percentage</p>
          <p className="text-4xl font-extrabold text-green-400">{data.percentage}%</p>
        </div>
      </div>

      {data.questions.map((q, qi) => {
        const notAnswered = q.selectedOptionIndex === -1;
        return (
          <div key={q.questionId} className="bg-gray-950 border border-gray-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <p className="font-semibold">
                <span className="text-gray-500 mr-2">{qi + 1}.</span>
                {q.questionText}
              </p>
              <span
                className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${
                  q.isCorrect
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {q.isCorrect ? "Correct" : notAnswered ? "Not answered" : "Incorrect"}
              </span>
            </div>

            <div className="space-y-2">
              {q.options.map((opt, oi) => (
                <div key={oi} className={`p-3 rounded-lg border flex justify-between gap-3 ${optionClass(q, oi)}`}>
                  <span>{opt}</span>
                  <span className="text-xs text-gray-400 whitespace-nowrap">
                    {oi === q.correctOptionIndex && "Correct answer"}
                    {oi === q.selectedOptionIndex && oi !== q.correctOptionIndex && "Your answer"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TestReview;