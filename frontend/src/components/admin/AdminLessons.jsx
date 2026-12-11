import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Plus, Pencil, Trash2, GripVertical, Eye, X, FileText } from "lucide-react";
import { baseUrl, authHeaders } from "../../api";
import LessonFormModal from "../../components/admin/LessonFormModal";



const request = async (path, { method = "GET", body } = {}) => {
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json", ...authHeaders() } : authHeaders(),
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Something went wrong");
  return json;
};

const reorder = (list, from, to) => {
  const copy = [...list];
  const [moved] = copy.splice(from, 1);
  copy.splice(to, 0, moved);
  return copy;
};

const AdminLessons = () => {
  const { id: courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [preview, setPreview] = useState(null);
  const [indexing, setIndexing] = useState(false);
  const dragIndex = useRef(null);

    const indexForAi = async () => {
    setIndexing(true);
    try {
      const json = await request(`/api/ai/courses/${courseId}/index`, { method: "POST" });
      const chunks = json.data.reduce((n, r) => n + r.chunks, 0);
      toast.success(`Indexed ${json.data.length} lessons (${chunks} sections) for the assistant`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIndexing(false);
    }
  };

  const load = useCallback(async () => {
    try {
      const [c, l] = await Promise.all([
        request(`/api/courses/${courseId}`),
        request(`/api/lessons/course/${courseId}`),
      ]);
      setCourse(c.data);
      setLessons(l.data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDrop = async (dropIndex) => {
    const from = dragIndex.current;
    dragIndex.current = null;
    if (from === null || from === dropIndex) return;

    const next = reorder(lessons, from, dropIndex);
    setLessons(next);
    try {
      await request(`/api/lessons/course/${courseId}/reorder`, {
        method: "PUT",
        body: { order: next.map((l) => l._id) },
      });
      toast.success("Lesson order saved");
    } catch (err) {
      toast.error(err.message);
      load();
    }
  };

  const deleteLesson = async (lesson) => {
    if (!window.confirm(`Delete lesson "${lesson.title}" and its PDF?`)) return;
    try {
      await request(`/api/lessons/${lesson._id}`, { method: "DELETE" });
      toast.success("Lesson deleted");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (lesson) => {
    setEditing(lesson);
    setFormOpen(true);
  };

  if (loading) return <p className="text-center py-24 text-gray-400">Loading curriculum...</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-green-400">{course?.title}</p>
          <h1 className="text-3xl font-bold">Curriculum</h1>
          <p className="text-gray-400 text-sm">
            {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"} · Drag to reorder. Changes don't
            publish the course.
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/courses" className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800">
            ← Courses
          </Link>
                    <Link
            to={`/admin/tests?course=${courseId}`}
            className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800"
          >
            Course tests
          </Link>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold"
          >
            <Plus size={18} /> Add lesson
          </button>
                    <Link
            to={`/admin/courses/${courseId}/quiz-draft`}
            className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800"
          >
            AI quiz draft
          </Link>
          <button
            onClick={indexForAi}
            disabled={indexing}
            className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800 disabled:opacity-60"
          >
            {indexing ? "Indexing..." : "Index for AI"}
          </button>
        </div>
      </div>

      {error && <div className="px-4 py-3 rounded-lg bg-red-900/40 text-red-300">{error}</div>}

      {lessons.length === 0 ? (
        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-10 text-center text-gray-400">
          No lessons yet. Add the first lesson for this course.
        </div>
      ) : (
        <div className="space-y-3">
          {lessons.map((l, i) => (
            <div
              key={l._id}
              draggable
              onDragStart={() => (dragIndex.current = i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(i)}
              className="flex items-center gap-4 p-4 bg-gray-950 border border-gray-800 rounded-xl cursor-move"
            >
              <GripVertical className="text-gray-500 shrink-0" size={18} />
              <span className="text-gray-500 w-6 shrink-0">{i + 1}</span>

              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{l.title}</p>
                <p className="text-xs text-gray-500">
                  {l.topics.length} {l.topics.length === 1 ? "topic" : "topics"}
                </p>
              </div>

              <span
                className={`hidden sm:flex items-center gap-1 text-xs px-2 py-1 rounded-full shrink-0 ${
                  l.pdfUrl ? "bg-green-500/15 text-green-400" : "bg-gray-800 text-gray-500"
                }`}
              >
                <FileText size={12} /> {l.pdfUrl ? l.pdfName || "PDF" : "No PDF"}
              </span>

              <div className="flex gap-1 shrink-0">
                <button onClick={() => setPreview(l)} className="p-2 rounded-lg hover:bg-gray-800" title="Preview">
                  <Eye size={16} />
                </button>
                <button onClick={() => openEdit(l)} className="p-2 rounded-lg hover:bg-gray-800" title="Edit">
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => deleteLesson(l)}
                  className="p-2 rounded-lg hover:bg-red-900/40 text-red-400"
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {formOpen && (
        <LessonFormModal
          courseId={courseId}
          lesson={editing}
          onClose={() => setFormOpen(false)}
          onSaved={() => {
            setFormOpen(false);
            load();
          }}
        />
      )}

      {preview && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-gray-950 border border-gray-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-800">
              <h2 className="font-bold">{preview.title}</h2>
              <button onClick={() => setPreview(null)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="p-4 overflow-y-auto space-y-5">
              {preview.topics.map((t) => (
                <div key={t._id} className="border-l-2 border-green-500 pl-4">
                  <p className="font-semibold">{t.title}</p>
                  {t.description && (
                    <p className="text-gray-400 text-sm mt-1 whitespace-pre-line">{t.description}</p>
                  )}
                </div>
              ))}
              {preview.pdfUrl ? (
                <iframe
                  src={`${baseUrl}${preview.pdfUrl}`}
                  title={preview.title}
                  className="w-full h-[60vh] rounded-lg bg-white"
                />
              ) : (
                <p className="text-gray-500">No PDF uploaded for this lesson.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLessons;