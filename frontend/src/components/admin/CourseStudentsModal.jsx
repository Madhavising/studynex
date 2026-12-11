import { useEffect, useState } from "react";
import { baseUrl, authHeaders } from "../../api";

const CourseStudentsModal = ({ course, onClose }) => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/courses/${course._id}/students`, {
          headers: authHeaders(),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Failed to load students");
        setEnrollments(json.data);
      } catch (err) {
        setError(err.message || "Could not connect to server");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [course._id]);

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />

      <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-gray-950 border border-gray-800 rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl font-bold">Enrolled Students</h2>
            <p className="text-gray-400 text-sm">{course.title}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
        </div>

        {loading && <p className="text-gray-400">Loading...</p>}
        {error && <div className="px-4 py-2 rounded-lg bg-red-900/40 text-red-300 text-sm">{error}</div>}

        {!loading && !error && enrollments.length === 0 && (
          <p className="text-gray-500">No students enrolled yet.</p>
        )}

        {!loading && !error && enrollments.length > 0 && (
          <ul className="divide-y divide-gray-800">
            {enrollments.map((e) => (
              <li key={e._id} className="py-3 flex justify-between gap-4">
                <div>
                  <p className="font-medium">{e.student?.name || "Deleted user"}</p>
                  <p className="text-sm text-gray-400">{e.student?.email}</p>
                </div>
                <span className="text-sm text-gray-500">
                  {new Date(e.enrolledAt).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CourseStudentsModal;