import { useState } from "react";
import { baseUrl, authHeaders } from "../../api";

const DIFFICULTIES = ["beginner", "intermediate", "advanced"];

const CourseFormModal = ({ course, onClose, onSaved }) => {
  const isEdit = Boolean(course);

  const [form, setForm] = useState({
    title: course?.title || "",
    slug: course?.slug || "",
    description: course?.description || "",
    price: course?.price ?? 0,
    duration: course?.duration || "",
    category: course?.category || "General",
    difficulty: course?.difficulty || "beginner",
    thumbnail: course?.thumbnail || "",
    status: course?.status || "active",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) return setError("Course title is required");
    if (!form.description.trim()) return setError("Course description is required");
    if (Number(form.price) < 0) return setError("Price cannot be negative");

    const body = {
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      duration: form.duration.trim(),
      category: form.category.trim() || "General",
      difficulty: form.difficulty,
      thumbnail: form.thumbnail.trim(),
      status: form.status,
    };
    // Slug is optional. Leave it out to let the server generate it from the title.
    if (form.slug.trim()) body.slug = form.slug.trim();

    setSaving(true);
    setError("");
    try {
      const res = await fetch(
        isEdit ? `${baseUrl}/api/courses/${course._id}` : `${baseUrl}/api/courses`,
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json", ...authHeaders() },
          body: JSON.stringify(body),
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Could not save course");
      onSaved(isEdit ? "Course updated" : "Course created");
    } catch (err) {
      setError(err.message || "Could not connect to server");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full px-3 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:border-green-500 outline-none";

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-gray-950 border border-gray-800 rounded-2xl w-full max-w-2xl my-8">
        <form onSubmit={handleSubmit}>
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <h2 className="text-xl font-bold">{isEdit ? "Edit Course" : "New Course"}</h2>
            <button type="button" onClick={onClose} className="text-gray-400 hover:text-white">
              ✕
            </button>
          </div>

          <div className="p-6 space-y-4">
            {error && <div className="px-4 py-3 rounded-lg bg-red-900/40 text-red-300">{error}</div>}

            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-400 mb-1">Title</label>
                <input className={inputClass} value={form.title} onChange={set("title")} />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-gray-400 mb-1">Description</label>
                <textarea rows={3} className={inputClass} value={form.description} onChange={set("description")} />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Category</label>
                <input className={inputClass} value={form.category} onChange={set("category")} placeholder="e.g. Security" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Difficulty</label>
                <select className={inputClass} value={form.difficulty} onChange={set("difficulty")}>
                  {DIFFICULTIES.map((d) => (
                    <option key={d} value={d}>
                      {d.charAt(0).toUpperCase() + d.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Price (£)</label>
                <input type="number" min="0" step="0.01" className={inputClass} value={form.price} onChange={set("price")} />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Duration</label>
                <input className={inputClass} value={form.duration} onChange={set("duration")} placeholder="e.g. 4 weeks" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-gray-400 mb-1">Thumbnail URL (optional)</label>
                <input className={inputClass} value={form.thumbnail} onChange={set("thumbnail")} />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Slug (optional)</label>
                <input className={inputClass} value={form.slug} onChange={set("slug")} placeholder="auto from title" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Status</label>
                <select className={inputClass} value={form.status} onChange={set("status")}>
                  <option value="active">Published</option>
                  <option value="inactive">Draft (hidden)</option>
                </select>
              </div>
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
              {saving ? "Saving..." : isEdit ? "Save changes" : "Create course"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CourseFormModal;