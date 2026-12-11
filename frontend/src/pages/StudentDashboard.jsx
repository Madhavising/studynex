import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, ClipboardList, TrendingUp } from "lucide-react";
import { authHeaders, baseUrl } from "../api";

const StatCard = ({ icon: Icon, label, value }) => (
  <div className="bg-gray-950 border border-gray-800 rounded-2xl p-5 flex items-center gap-4">
    <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-gray-400 text-sm">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </div>
);

const StudentDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/dashboard/student`, {
         headers: authHeaders(),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Failed to load dashboard");
        setData(json.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return <p className="text-center py-20 text-gray-400">Loading dashboard...</p>;
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto mt-20 px-4 py-3 rounded-lg bg-red-900/40 text-red-300">
        {error}
      </div>
    );
  }

  const { enrolledCourses, testsTaken, averageScore, progress } = data;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Dashboard</h1>
          <p className="text-gray-400">Track your learning progress</p>
        </div>
       <div className="flex gap-3">
  <Link to="/dashboard/courses" className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800">
    My Courses
  </Link>
  <Link to="/courses" className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold">
    Browse Courses
  </Link>
</div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={BookOpen} label="Enrolled Courses" value={enrolledCourses} />
        <StatCard icon={ClipboardList} label="Tests Taken" value={testsTaken} />
        <StatCard icon={TrendingUp} label="Average Score" value={`${averageScore}%`} />
      </div>

      {/* Progress per course */}
      <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
        <h2 className="text-xl font-semibold mb-4">My Courses & Progress</h2>

        {progress.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-400 mb-4">You haven't enrolled in any course yet.</p>
            <Link to="/courses" className="text-green-400 hover:underline">
              Find a course
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {progress.map((item) => (
              <div key={item.course._id}>
                <div className="flex justify-between mb-1">
                  <p className="font-medium">{item.course.title}</p>
                  <p className="text-sm text-gray-400">
                    {item.attempted}/{item.totalTests} tests · {item.progressPercent}%
                  </p>
                </div>
                <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 rounded-full transition-all duration-500"
                    style={{ width: `${item.progressPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;