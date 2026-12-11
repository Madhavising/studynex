import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { baseUrl, authHeaders } from "../../api";
import TestFormModal from "../../components/admin/TestFormModal";
import { toast } from "react-toastify";

const AdminTests = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
    const [searchParams] = useSearchParams();
  const courseFilter = searchParams.get("course") || "";
  const visibleTests = courseFilter
    ? tests.filter((t) => t.course?._id === courseFilter)
    : tests;

  const loadTests = useCallback(async () => {
    try {
      const res = await fetch(`${baseUrl}/api/tests`, { headers: authHeaders() });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Failed to load tests");
      setTests(json.data);
      setError("");
    } catch (err) {
      setError(err.message || "Could not connect to server");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTests();
  }, [loadTests]);

  const toggleActive = async (test) => {
    try {
      const res = await fetch(`${baseUrl}/api/tests/${test._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ isActive: !test.isActive }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Could not update test");
      loadTests();
    } catch (err) {
      setError(err.message);
    }
  };

    const handleDelete = async (test) => {
    try {
      const res = await fetch(`${baseUrl}/api/tests/${test._id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Could not delete test");
      toast.success("Test deleted");
      loadTests();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (test) => {
    setEditing(test);
    setModalOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Tests</h1>
          <p className="text-gray-400">
            {tests.length} {tests.length === 1 ? "test" : "tests"}
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin" className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800">
            ← Dashboard
          </Link>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold"
          >
            <Plus size={18} /> New Test
          </button>
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-lg bg-red-900/40 text-red-300">{error}</div>
      )}

      {loading ? (
        <p className="text-gray-400">Loading tests...</p>
      ) : tests.length === 0 ? (
        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-10 text-center text-gray-400">
          No tests yet. Create your first test.
        </div>
      ) : (
        <div className="overflow-x-auto bg-gray-950 border border-gray-800 rounded-2xl">
          <table className="w-full text-sm">
            <thead className="bg-gray-900 text-left text-gray-400">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">Course</th>
                <th className="p-4">Questions</th>
                <th className="p-4">Duration</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
                            {visibleTests.map((t) => (
                <tr key={t._id} className="border-t border-gray-800">
                  <td className="p-4 font-semibold">{t.title}</td>
                  <td className="p-4 text-gray-300">{t.course?.title || "—"}</td>
                  <td className="p-4">{t.questions.length}</td>
                  <td className="p-4">{t.durationMinutes} min</td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleActive(t)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        t.isActive ? "bg-green-500/20 text-green-400" : "bg-gray-700 text-gray-300"
                      }`}
                    >
                      {t.isActive ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openEdit(t)}
                        className="p-2 rounded-lg hover:bg-gray-800"
                        title="Edit"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(t)}
                        className="p-2 rounded-lg hover:bg-red-900/40 text-red-400"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <TestFormModal
          test={editing}
          defaultCourseId={courseFilter}
          onClose={() => setModalOpen(false)}
          onSaved={() => {
            setModalOpen(false);
            loadTests();
          }}
        />
      )}
    </div>
  );
};

export default AdminTests;