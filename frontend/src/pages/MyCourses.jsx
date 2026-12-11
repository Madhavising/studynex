import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { baseUrl, authHeaders } from "../api";

const MyCourses = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/dashboard/student`, { headers: authHeaders() });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Failed to load your courses");
        setItems(json.data.progress);
      } catch (err) {
        setError(err.message || "Could not connect to server");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p className="text-center py-24 text-gray-400">Loading your courses...</p>;

  if (error) {
    return (
      <div className="max-w-xl mx-auto mt-20 px-4 py-3 rounded-lg bg-red-900/40 text-red-300">{error}</div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Courses</h1>
          <p className="text-gray-400">
            {items.length} enrolled {items.length === 1 ? "course" : "courses"}
          </p>
        </div>
        <Link to="/dashboard" className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800">
          ← Dashboard
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-10 text-center">
          <p className="text-gray-400 mb-4">You haven't enrolled in any course yet.</p>
          <Link to="/courses" className="px-5 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold">
            Browse courses
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => {
            const { course } = item;
            const available = course.status === "active";

            return (
              <div
                key={course._id}
                className="bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden flex flex-col"
              >
                {course.thumbnail ? (
                  <img src={course.thumbnail} alt={course.title} className="w-full h-40 object-cover" />
                ) : (
                  <div className="h-40 flex items-center justify-center p-4 text-center text-xl font-bold bg-gradient-to-br from-green-700 to-gray-900">
                    {course.title}
                  </div>
                )}

                <div className="p-6 flex flex-col gap-4 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold">{course.title}</h2>
                      <p className="text-sm text-gray-500">
                        Enrolled {new Date(item.enrolledAt).toLocaleDateString()}
                      </p>
                    </div>
                    {!available && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-700 text-gray-300">
                        Unavailable
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">
                        {item.completedLessons}/{item.totalLessons} lessons completed
                      </span>
                      <span className="font-semibold text-green-400">{item.progressPercent}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500 rounded-full transition-all duration-500"
                        style={{ width: `${item.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-auto pt-2">
                    {available ? (
                      <Link
                        to={`/dashboard/courses/${course._id}`}
                        className="inline-block px-5 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold text-sm"
                      >
                        {item.completedLessons > 0 ? "Continue Learning" : "Start Learning"}
                      </Link>
                    ) : (
                      <p className="text-sm text-gray-500">
                        This course is currently unavailable. Contact your administrator for details.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyCourses;