import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { baseUrl, authHeaders } from "../api";

const StudentTests = () => {
  const [available, setAvailable] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [aRes, hRes] = await Promise.all([
          fetch(`${baseUrl}/api/tests/available`, { headers: authHeaders() }),
          fetch(`${baseUrl}/api/tests/my/history`, { headers: authHeaders() }),
        ]);
        const aJson = await aRes.json();
        const hJson = await hRes.json();
        if (!aRes.ok) throw new Error(aJson.message || "Failed to load tests");
        if (!hRes.ok) throw new Error(hJson.message || "Failed to load history");
        setAvailable(aJson.data);
        setHistory(hJson.data);
      } catch (err) {
        setError(err.message || "Could not connect to server");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Map testId -> attempt, so each test card can link to its result
  const attemptByTest = Object.fromEntries(
    history.filter((h) => h.test).map((h) => [h.test._id, h])
  );

  if (loading) {
    return <p className="text-center py-24 text-gray-400">Loading tests...</p>;
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto mt-20 px-4 py-3 rounded-lg bg-red-900/40 text-red-300">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Tests</h1>
          <p className="text-gray-400">Tests from the courses you are enrolled in</p>
        </div>
        <Link to="/dashboard" className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800">
          ← Dashboard
        </Link>
      </div>

      {/* Available tests */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Available tests</h2>

        {available.length === 0 ? (
          <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8 text-center text-gray-400">
            No tests are available yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {available.map((t) => {
              const attempt = attemptByTest[t._id];
              return (
                <div key={t._id} className="bg-gray-950 border border-gray-800 rounded-2xl p-6 flex flex-col gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-green-400">{t.course?.title}</p>
                    <h3 className="text-lg font-bold mt-1">{t.title}</h3>
                    {t.description && (
                      <p className="text-sm text-gray-400 mt-2 line-clamp-2">{t.description}</p>
                    )}
                  </div>

                  <div className="text-sm text-gray-400 flex gap-4">
                    <span>{t.questions?.length || 0} questions</span>
                    <span>{t.durationMinutes} min</span>
                  </div>

                  <div className="mt-auto">
                    {attempt ? (
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-green-400">
                          {attempt.score}/{attempt.totalQuestions} ({attempt.percentage}%)
                        </span>
                        <Link
                          to={`/dashboard/tests/review/${attempt._id}`}
                          className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800 text-sm"
                        >
                          View result
                        </Link>
                      </div>
                    ) : (
                      <Link
                        to={`/dashboard/tests/${t._id}/take`}
                        className="inline-block px-5 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold text-sm"
                      >
                        Start test
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* History */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Test history</h2>

        {history.length === 0 ? (
          <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8 text-center text-gray-400">
            You haven't taken any tests yet.
          </div>
        ) : (
          <div className="overflow-x-auto bg-gray-950 border border-gray-800 rounded-2xl">
            <table className="w-full text-sm">
              <thead className="bg-gray-900 text-left text-gray-400">
                <tr>
                  <th className="p-4">Test</th>
                  <th className="p-4">Course</th>
                  <th className="p-4">Score</th>
                  <th className="p-4">Submitted</th>
                  <th className="p-4 text-right">Result</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h._id} className="border-t border-gray-800">
                    <td className="p-4 font-semibold">{h.test?.title || "Deleted test"}</td>
                    <td className="p-4 text-gray-300">{h.course?.title || "—"}</td>
                    <td className="p-4">
                      {h.score}/{h.totalQuestions} ({h.percentage}%)
                    </td>
                    <td className="p-4 text-gray-400">
                      {new Date(h.submittedAt).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right">
                      <Link
                        to={`/dashboard/tests/review/${h._id}`}
                        className="text-green-400 hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default StudentTests;