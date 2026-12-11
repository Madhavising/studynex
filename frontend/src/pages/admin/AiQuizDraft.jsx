import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Sparkles } from "lucide-react";
import { baseUrl, authHeaders } from "../../api";
import TestFormModal from "../../components/admin/TestFormModal";

const AdminQuizDraft = () => {
  const { id: courseId } = useParams();
  const navigate = useNavigate();

  const [lessons, setLessons] = useState([]);
  const [lessonId, setLessonId] = useState("");
  const [count, setCount] = useState(5);
  const [generating, setGenerating] = useState(false);
  const [draft, setDraft] = useState(null);
  const [saveOpen, setSaveOpen] = useState(false);
  const [models, setModels] = useState([]);
  const [modelId, setModelId] = useState(""); // "" = Auto (priority fallback)
  const [elapsed, setElapsed] = useState(0);

  // Seconds counter while the AI works, so a slow generation doesn't look frozen
  useEffect(() => {
    if (!generating) return;
    setElapsed(0);
    const timer = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [generating]);

  useEffect(() => {
    fetch(`${baseUrl}/api/ai/models`, { headers: authHeaders() })
      .then((r) => r.json())
      .then((j) => setModels((j.data || []).filter((m) => m.supportsTools)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch(`${baseUrl}/api/ai/models`, { headers: authHeaders() })
      .then((r) => r.json())
      .then((j) => setModels((j.data || []).filter((m) => m.supportsTools)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/lessons/course/${courseId}`, {
          headers: authHeaders(),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Could not load lessons");
        setLessons(json.data);
        if (json.data[0]) setLessonId(json.data[0]._id);
      } catch (err) {
        toast.error(err.message);
      }
    };
    load();
  }, [courseId]);

  const generate = async () => {
    if (!lessonId) return toast.warn("Choose a lesson first");

    setGenerating(true);
    setDraft(null);
    try {
      const res = await fetch(
        `${baseUrl}/api/ai/lessons/${lessonId}/quiz-draft`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", ...authHeaders() },
          body: JSON.stringify({
            count: Number(count),
            ...(modelId && { model: modelId }),
          }),
        },
      );
      const json = await res.json();
      if (!res.ok)
        throw new Error(json.message || "Could not generate the draft");

      setDraft(json.data);
      const { questions, requested } = json.data;
      if (questions.length < requested) {
        toast.warn(
          `Only ${questions.length} of ${requested} questions were usable. Generate again for more.`,
        );
      } else {
        toast.success(
          `Drafted ${questions.length} questions. Review them below.`,
        );
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setGenerating(false);
    }
  };

  const selectClass =
    "px-3 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:border-green-500 outline-none";

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Sparkles className="text-green-400" size={26} /> AI quiz draft
          </h1>
          <p className="text-gray-400 text-sm">
            The agent reads a lesson and drafts questions. Nothing is saved
            until you review and create the test.
          </p>
        </div>
        <Link
          to={`/admin/courses/${courseId}/lessons`}
          className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800"
        >
          ← Curriculum
        </Link>
      </div>

      <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6 flex flex-wrap items-end gap-4">
        <div className="flex-1 min-w-[220px]">
          <label className="block text-sm text-gray-400 mb-1">Lesson</label>
          <select
            className={`${selectClass} w-full`}
            value={lessonId}
            onChange={(e) => setLessonId(e.target.value)}
          >
            {lessons.map((l) => (
              <option key={l._id} value={l._id}>
                {l.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Model</label>
          <select
            className={selectClass}
            value={modelId}
            onChange={(e) => setModelId(e.target.value)}
          >
            <option value="">Auto (fallback)</option>
            {models.map((m) => (
              <option key={m.id} value={m.id} disabled={!m.available}>
                {m.model}
                {!m.available ? " (unavailable)" : ""}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Model</label>
          <select
            className={selectClass}
            value={modelId}
            onChange={(e) => setModelId(e.target.value)}
          >
            <option value="">Auto (fallback)</option>
            {models.map((m) => (
              <option key={m.id} value={m.id} disabled={!m.available}>
                {m.model}
                {!m.available ? " (unavailable)" : ""}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={generate}
          disabled={generating || lessons.length === 0}
          className="px-5 py-2.5 rounded-lg bg-green-500 hover:bg-green-600 font-semibold disabled:opacity-60"
        >
          {generating
            ? `Generating... ${elapsed}s (can take a minute or two)`
            : "Generate draft"}
        </button>
      </div>

      {draft && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">
                Draft: {draft.questions.length} questions from "
                {draft.lesson.title}"
              </h2>
              <p className="text-xs text-gray-500">
                Written by {draft.models?.join(", ")}. AI can be wrong: check
                each correct answer against the lesson. You can edit everything
                in the next step.
              </p>
            </div>
            <button
              onClick={() => setSaveOpen(true)}
              className="px-5 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold"
            >
              Create test from draft
            </button>
          </div>

          {draft.questions.map((q, qi) => (
            <div
              key={qi}
              className="bg-gray-950 border border-gray-800 rounded-2xl p-5 space-y-3"
            >
              <p className="font-semibold">
                <span className="text-gray-500 mr-2">{qi + 1}.</span>
                {q.questionText}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => (
                  <div
                    key={oi}
                    className={`px-3 py-2 rounded-lg border text-sm ${
                      oi === q.correctOptionIndex
                        ? "border-green-500 bg-green-500/10"
                        : "border-gray-800"
                    }`}
                  >
                    {opt}
                    {oi === q.correctOptionIndex && (
                      <span className="ml-2 text-xs text-green-400">
                        correct
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {saveOpen && draft && (
        <TestFormModal
          test={{
            title: `${draft.lesson.title} quiz`,
            description:
              "Drafted with the AI assistant and reviewed by the admin.",
            durationMinutes: 10,
            questions: draft.questions,
          }}
          defaultCourseId={courseId}
          onClose={() => setSaveOpen(false)}
          onSaved={() => {
            setSaveOpen(false);
            toast.success("Test created from the AI draft");
            navigate(`/admin/tests?course=${courseId}`);
          }}
        />
      )}
    </div>
  );
};

export default AdminQuizDraft;
