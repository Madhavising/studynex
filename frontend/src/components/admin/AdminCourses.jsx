import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Users, Power } from "lucide-react";
import { baseUrl, authHeaders } from "../../api";
import CourseFormModal from "../../components/admin/CourseFormModal";
import CourseStudentsModal from "../../components/admin/CourseStudentsModal";
import { toast } from "react-toastify";


const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [studentsFor, setStudentsFor] = useState(null);

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${baseUrl}/api/courses`, {
        headers: authHeaders(),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Failed to load courses");
      setCourses(json.data);
    } catch (err) {
      setError(err.message || "Could not connect to server");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const showNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3000);
  };

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (course) => {
    setEditing(course);
    setFormOpen(true);
  };

  const handleSaved = (msg) => {
    setFormOpen(false);
    showNotice(msg);
    loadCourses();
  };

  const toggleStatus = async (course) => {
    const next = course.status === "active" ? "inactive" : "active";
    try {
      const res = await fetch(`${baseUrl}/api/courses/${course._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ status: next }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Could not update status");
      showNotice(next === "active" ? "Course enabled" : "Course disabled");
      loadCourses();
    } catch (err) {
      setError(err.message);
    }
  };

    const deleteCourse = async (course) => {
    try {
      const res = await fetch(`${baseUrl}/api/courses/${course._id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Could not delete course");
      toast.success("Course deleted");
      loadCourses();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Manage Courses</h1>
          <p className="text-gray-400">
            Create, edit, enable or remove courses
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/admin"
            className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800"
          >
            ← Dashboard
          </Link>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold"
          >
            <Plus className="w-4 h-4" /> New Course
          </button>
        </div>
      </div>

      {notice && (
        <div className="px-4 py-2 rounded-lg bg-green-900/40 text-green-300">
          {notice}
        </div>
      )}
      {error && (
        <div className="px-4 py-2 rounded-lg bg-red-900/40 text-red-300">
          {error}
        </div>
      )}

      <div className="bg-gray-950 border border-gray-800 rounded-2xl overflow-x-auto">
        {loading ? (
          <p className="text-center py-12 text-gray-400">Loading courses...</p>
        ) : courses.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 mb-4">No courses yet.</p>
            <button
              onClick={openCreate}
              className="text-green-400 hover:underline"
            >
              Create your first course
            </button>
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-900 text-gray-400 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Students</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {courses.map((course) => (
                <tr key={course._id} className="hover:bg-gray-900/50">
                  <td className="px-4 py-3">
                    <p className="font-medium">{course.title}</p>
                    <p className="text-gray-500 text-xs">
                      /courses/{course.slug}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    £{Number(course.price).toFixed(2)}
                  </td>
                  <td className="px-4 py-3">{course.duration || "—"}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleStatus(course)}
                      className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
                        course.status === "active"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-gray-700 text-gray-300"
                      }`}
                    >
                      <Power className="w-3 h-3" />
                      {course.status === "active" ? "Enabled" : "Disabled"}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setStudentsFor(course)}
                      className="flex items-center gap-2 text-green-400 hover:underline"
                    >
                      <Users className="w-4 h-4" /> {course.enrolledCount ?? 0}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openEdit(course)}
                        className="p-2 rounded-lg hover:bg-gray-800 text-gray-300"
                        aria-label="Edit course"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <Link
                        to={`/admin/courses/${course._id}/lessons`}
                        className="px-3 py-1 rounded-lg border border-gray-600 hover:bg-gray-800 text-sm"
                      >
                        Lessons
                      </Link>
                      <button
                        onClick={() => deleteCourse(course)}
                        className="p-2 rounded-lg hover:bg-red-900/40 text-red-400"
                        aria-label="Delete course"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {formOpen && (
        <CourseFormModal
          course={editing}
          onClose={() => setFormOpen(false)}
          onSaved={handleSaved}
        />
      )}

      {studentsFor && (
        <CourseStudentsModal
          course={studentsFor}
          onClose={() => setStudentsFor(null)}
        />
      )}
    </div>
  );
};

export default AdminCourses;
