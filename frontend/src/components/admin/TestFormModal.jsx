import { useEffect, useState } from "react";
import { baseUrl, authHeaders } from "../../api";

const emptyQuestion = () => ({
  questionText: "",
  options: ["", ""],
  correctOptionIndex: 0,
});

const TestFormModal = ({ test, defaultCourseId = "", onClose, onSaved }) => {
   const isEdit = Boolean(test?._id);

  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
        course: test?.course?._id || defaultCourseId,
    title: test?.title || "",
    description: test?.description || "",
    durationMinutes: test?.durationMinutes || 30,
    isActive: test?.isActive ?? true,
  });
  const [questions, setQuestions] = useState(
    test?.questions?.length
      ? test.questions.map((q) => ({
          questionText: q.questionText,
          options: [...q.options],
          correctOptionIndex: q.correctOptionIndex,
        }))
      : [emptyQuestion()]
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load courses for the dropdown (create mode only)
  useEffect(() => {
    if (isEdit) return;
    const loadCourses = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/courses`, { headers: authHeaders() });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Could not load courses");
        setCourses(json.data);
      } catch (err) {
        setError(err.message || "Could not connect to server");
      }
    };
    loadCourses();
  }, [isEdit]);

  // ----- question helpers -----
  const updateQuestion = (qi, patch) =>
    setQuestions((qs) => qs.map((q, i) => (i === qi ? { ...q, ...patch } : q)));

  const updateOption = (qi, oi, value) =>
    setQuestions((qs) =>
      qs.map((q, i) =>
        i !== qi ? q : { ...q, options: q.options.map((o, j) => (j === oi ? value : o)) }
      )
    );

  const addOption = (qi) =>
    setQuestions((qs) =>
      qs.map((q, i) =>
        i === qi && q.options.length < 6 ? { ...q, options: [...q.options, ""] } : q
      )
    );

  // Keeps the correct answer pointing at the right option after a removal
  const removeOption = (qi, oi) =>
    setQuestions((qs) =>
      qs.map((q, i) => {
        if (i !== qi || q.options.length <= 2) return q;
        let correct = q.correctOptionIndex;
        if (oi === correct) correct = 0;
        else if (oi < correct) correct -= 1;
        return { ...q, options: q.options.filter((_, j) => j !== oi), correctOptionIndex: correct };
      })
    );

  const removeQuestion = (qi) =>
    setQuestions((qs) => (qs.length === 1 ? qs : qs.filter((_, i) => i !== qi)));

  // ----- validation & submit -----
  const validate = () => {
    if (!isEdit && !form.course) return "Please choose a course";
    if (!form.title.trim()) return "Test title is required";
    if (Number(form.durationMinutes) < 1) return "Duration must be at least 1 minute";
    if (questions.length === 0) return "Add at least one question";

    for (const [i, q] of questions.entries()) {
      const n = i + 1;
      if (!q.questionText.trim()) return `Question ${n} needs text`;
      if (q.options.length < 2) return `Question ${n} needs at least 2 options`;
      if (q.options.some((o) => !o.trim())) return `Question ${n} has an empty option`;
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }

    setSaving(true);
    setError("");

    const body = {
      title: form.title.trim(),
      description: form.description.trim(),
      durationMinutes: Number(form.durationMinutes),
      isActive: form.isActive,
      questions: questions.map((q) => ({
        questionText: q.questionText.trim(),
        options: q.options.map((o) => o.trim()),
        correctOptionIndex: Number(q.correctOptionIndex),
      })),
    };
    if (!isEdit) body.course = form.course;

    try {
      const res = await fetch(
        isEdit ? `${baseUrl}/api/tests/${test._id}` : `${baseUrl}/api/tests`,
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json", ...authHeaders() },
          body: JSON.stringify(body),
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Could not save test");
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
      <div className="bg-gray-950 border border-gray-800 rounded-2xl w-full max-w-3xl my-8">
        <form onSubmit={handleSubmit}>
          <div className="flex items-center justify-between p-6 border-b border-gray-800">
            <h2 className="text-xl font-bold">{isEdit ? "Edit Test" : "New Test"}</h2>
            <button type="button" onClick={onClose} className="text-gray-400 hover:text-white">
              ✕
            </button>
          </div>

          <div className="p-6 space-y-6">
            {error && <div className="px-4 py-3 rounded-lg bg-red-900/40 text-red-300">{error}</div>}

            {/* Test details */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Course</label>
                {isEdit ? (
                  <input className={inputClass} value={test?.course?.title || ""} disabled />
                ) : (
                  <select
                    className={inputClass}
                    value={form.course}
                    onChange={(e) => setForm({ ...form, course: e.target.value })}
                  >
                    <option value="">Select a course</option>
                    {courses.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Duration (minutes)</label>
                <input
                  type="number"
                  min="1"
                  className={inputClass}
                  value={form.durationMinutes}
                  onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-400 mb-1">Title</label>
                <input
                  className={inputClass}
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-400 mb-1">Description</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                />
                Active (students can see and take it)
              </label>
            </div>

            {/* Questions */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Questions ({questions.length})</h3>
                <button
                  type="button"
                  onClick={() => setQuestions([...questions, emptyQuestion()])}
                  className="px-3 py-1.5 rounded-lg border border-gray-600 hover:bg-gray-800 text-sm"
                >
                  + Add question
                </button>
              </div>

              {isEdit && (
                <p className="text-xs text-yellow-400">
                  Changing questions after students have attempted this test can make their saved results
                  harder to match up.
                </p>
              )}

              {questions.map((q, qi) => (
                <div key={qi} className="border border-gray-800 rounded-xl p-4 space-y-3">
                  <div className="flex gap-3 items-start">
                    <span className="text-gray-500 text-sm pt-2">{qi + 1}.</span>
                    <input
                      className={inputClass}
                      placeholder="Question text"
                      value={q.questionText}
                      onChange={(e) => updateQuestion(qi, { questionText: e.target.value })}
                    />
                    <button
                      type="button"
                      onClick={() => removeQuestion(qi)}
                      disabled={questions.length === 1}
                      className="px-2 py-2 text-red-400 hover:bg-red-900/40 rounded-lg disabled:opacity-30"
                      title="Remove question"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="pl-7 space-y-2">
                    <p className="text-xs text-gray-500">Select the correct answer</p>
                    {q.options.map((opt, oi) => (
                      <div key={oi} className="flex items-center gap-3">
                        <input
                          type="radio"
                          name={`correct-${qi}`}
                          checked={q.correctOptionIndex === oi}
                          onChange={() => updateQuestion(qi, { correctOptionIndex: oi })}
                          className="accent-green-500"
                        />
                        <input
                          className={inputClass}
                          placeholder={`Option ${oi + 1}`}
                          value={opt}
                          onChange={(e) => updateOption(qi, oi, e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => removeOption(qi, oi)}
                          disabled={q.options.length <= 2}
                          className="px-2 text-gray-400 hover:text-red-400 disabled:opacity-30"
                          title="Remove option"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => addOption(qi)}
                      disabled={q.options.length >= 6}
                      className="text-sm text-green-400 hover:underline disabled:opacity-30"
                    >
                      + Add option
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 p-6 border-t border-gray-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold disabled:opacity-60"
            >
              {saving ? "Saving..." : isEdit ? "Save changes" : "Create test"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TestFormModal;