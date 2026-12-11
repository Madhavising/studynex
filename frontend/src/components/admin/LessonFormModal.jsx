import { useState } from "react";
import { toast } from "react-toastify";
import { baseUrl, authHeaders } from "../../api";

const MAX_PDF_BYTES = 10 * 1024 * 1024;
const emptyTopic = () => ({ title: "", description: "" });

const LessonFormModal = ({ courseId, lesson, onClose, onSaved }) => {
  const isEdit = Boolean(lesson);

  const [title, setTitle] = useState(lesson?.title || "");
  const [topics, setTopics] = useState(
    lesson?.topics?.length
      ? lesson.topics.map((t) => ({ title: t.title, description: t.description || "" }))
      : [emptyTopic()]
  );
  const [pdf, setPdf] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const updateTopic = (i, field, value) =>
    setTopics((ts) => ts.map((t, j) => (j === i ? { ...t, [field]: value } : t)));

  const removeTopic = (i) => setTopics((ts) => ts.filter((_, j) => j !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return setError("Lesson name is required");
    if (topics.some((t) => !t.title.trim())) return setError("Every topic needs a title. Remove any empty ones.");
    if (pdf && pdf.type !== "application/pdf") return setError("Only PDF files are allowed");
    if (pdf && pdf.size > MAX_PDF_BYTES) return setError("PDF must be 10 MB or smaller");

    const body = new FormData();
    body.append("title", title.trim());
    body.append(
      "topics",
      JSON.stringify(topics.map((t) => ({ title: t.title.trim(), description: t.description.trim() })))
    );
    if (pdf) body.append("pdf", pdf);

    setSaving(true);
    setError("");
    try {
      const res = await fetch(
        isEdit ? `${baseUrl}/api/lessons/${lesson._id}` : `${baseUrl}/api/lessons/course/${courseId}`,
        {
          method: isEdit ? "PUT" : "POST",
          headers: authHeaders(),
          body,
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Could not save lesson");

      toast.success(isEdit ? "Lesson updated" : "Lesson added");
      onSaved();
    } catch (err) {
      setError(err.message || "Could not connect to server");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full px-3 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:border-green-500 outline-none";

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-start justify-center p-4 overflow-y-auto">
      <div className="bg-gray-950 border border-gray-800 rounded-2xl w-full max-w-2xl my-8">
        <form onSubmit={handleSubmit}>
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <h2 className="text-xl font-bold">{isEdit ? "Edit Lesson" : "New Lesson"}</h2>
            <button type="button" onClick={onClose} className="text-gray-400 hover:text-white">
              ✕
            </button>
          </div>

          <div className="p-6 space-y-6">
            {error && <div className="px-4 py-3 rounded-lg bg-red-900/40 text-red-300">{error}</div>}

            <div>
              <label className="block text-sm text-gray-400 mb-1">Lesson name</label>
              <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            {/* Topics */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Topics ({topics.length})</h3>
                <button
                  type="button"
                  onClick={() => setTopics([...topics, emptyTopic()])}
                  className="px-3 py-1.5 rounded-lg border border-gray-600 hover:bg-gray-800 text-sm"
                >
                  + Add topic
                </button>
              </div>

              {topics.map((t, i) => (
                <div key={i} className="border border-gray-800 rounded-xl p-4 space-y-3">
                  <div className="flex gap-3 items-start">
                    <input
                      className={inputClass}
                      placeholder="Topic title"
                      value={t.title}
                      onChange={(e) => updateTopic(i, "title", e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => removeTopic(i)}
                      className="px-2 py-2 text-red-400 hover:bg-red-900/40 rounded-lg"
                      title="Remove topic"
                    >
                      ✕
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    className={inputClass}
                    placeholder="Topic description"
                    value={t.description}
                    onChange={(e) => updateTopic(i, "description", e.target.value)}
                  />
                </div>
              ))}
            </div>

            {/* PDF */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Lesson PDF (optional)</label>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setPdf(e.target.files[0] || null)}
                className="text-sm text-gray-300"
              />
              {isEdit && lesson.pdfName && (
                <p className="text-xs text-gray-500 mt-2">
                  Current file: {lesson.pdfName}. Leave empty to keep it.
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 p-6 border-t border-gray-800">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold disabled:opacity-60"
            >
              {saving ? "Saving..." : isEdit ? "Save changes" : "Add lesson"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LessonFormModal;