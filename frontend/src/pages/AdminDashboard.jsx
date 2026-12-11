import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, BookOpen, ClipboardList, CheckCircle } from "lucide-react";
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

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/dashboard/admin`, {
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

  const { stats, recentEnrollments, recentSubmissions } = data;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-400">Overview of your platform</p>
        </div>
       <div className="flex flex-wrap gap-3">
  <Link
    to="/admin/courses"
    className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold"
  >
    Manage Courses
  </Link>

  <Link
    to="/admin/tests"
    className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800"
  >
    Manage Tests
  </Link>

  <Link
    to="/admin/contact-messages"
    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold"
  >
    Contact Messages
  </Link>
</div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Students" value={stats.students} />
        <StatCard icon={BookOpen} label="Total Courses" value={stats.courses} />
        <StatCard icon={ClipboardList} label="Total Tests" value={stats.tests} />
        <StatCard icon={CheckCircle} label="Test Attempts" value={stats.attempts} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent enrollments */}
        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Enrollments</h2>
          {recentEnrollments.length === 0 ? (
            <p className="text-gray-500">No enrollments yet.</p>
          ) : (
            <ul className="divide-y divide-gray-800">
              {recentEnrollments.map((e) => (
                <li key={e._id} className="py-3 flex justify-between gap-4">
                  <div>
                    <p className="font-medium">{e.student?.name}</p>
                    <p className="text-sm text-gray-400">{e.course?.title}</p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(e.enrolledAt).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent submissions */}
        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Test Submissions</h2>
          {recentSubmissions.length === 0 ? (
            <p className="text-gray-500">No submissions yet.</p>
          ) : (
            <ul className="divide-y divide-gray-800">
              {recentSubmissions.map((a) => (
                <li key={a._id} className="py-3 flex justify-between gap-4">
                  <div>
                    <p className="font-medium">{a.student?.name}</p>
                    <p className="text-sm text-gray-400">{a.test?.title}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-400">{a.percentage}%</p>
                    <p className="text-xs text-gray-500">
                      {a.score}/{a.totalQuestions}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;