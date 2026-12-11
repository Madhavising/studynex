import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Download,
  ExternalLink,
  FileText,
  Lock,
} from "lucide-react";
import { baseUrl, authHeaders } from "../api";
import CourseAssistant from "../components/ai/CourseAssistant";

// Collapsible section used for topics and the PDF
const Accordion = ({
  title,
  subtitle,
  icon: Icon,
  open,
  onToggle,
  children,
}) => (
  <div className="rounded-xl border border-gray-800 bg-gray-900/40 overflow-hidden">
    <button
      onClick={onToggle}
      aria-expanded={open}
      className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-gray-800/50 transition"
    >
      {Icon && <Icon size={18} className="text-green-400 shrink-0" />}
      <div className="flex-1 min-w-0">
        <p className="font-semibold truncate">{title}</p>
        {subtitle && (
          <p className="text-xs text-gray-500 truncate">{subtitle}</p>
        )}
      </div>
      <ChevronDown
        size={18}
        className={`text-gray-400 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      />
    </button>
    {open && (
      <div className="px-5 pb-5 pt-1 border-t border-gray-800">{children}</div>
    )}
  </div>
);

const SectionLabel = ({ children }) => (
  <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
    {children}
  </h3>
);

const CourseLearn = () => {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [completed, setCompleted] = useState(new Set());
  const [currentId, setCurrentId] = useState(null);
  const [openTopics, setOpenTopics] = useState({});
  const [pdfOpen, setPdfOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/courses/${id}/learn`, {
          headers: authHeaders(),
        });
        const json = await res.json();
        if (!res.ok)
          throw new Error(json.message || "Could not open this course");

        const done = new Set(json.data.completedLessonIds);
        const start =
          json.data.lessons.find((l) => !done.has(l._id)) ||
          json.data.lessons[0];

        setData(json.data);
        setCompleted(done);
        setCurrentId(start?._id || null);
      } catch (err) {
        setError(err.message || "Could not connect to server");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const lessons = useMemo(() => data?.lessons || [], [data]);
  const total = lessons.length;
  const currentIndex = Math.max(
    0,
    lessons.findIndex((l) => l._id === currentId),
  );
  const current = lessons[currentIndex];

  // When the lesson changes: open its first topic, close the PDF
  useEffect(() => {
    if (!current) return;
    setOpenTopics(current.topics?.[0] ? { [current.topics[0]._id]: true } : {});
    setPdfOpen(false);
  }, [current?._id]); // eslint-disable-line react-hooks/exhaustive-deps

  const doneCount = lessons.filter((l) => completed.has(l._id)).length;
  const percent = total ? Math.round((doneCount / total) * 100) : 0;
  const remaining = total - doneCount;
  const testsUnlocked = doneCount >= total;
  const isDone = current ? completed.has(current._id) : false;

  const goTo = (index) => {
    if (index >= 0 && index < total) setCurrentId(lessons[index]._id);
  };

  const toggleTopic = (topicId) =>
    setOpenTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));

  const toggleComplete = async () => {
    if (!current || saving) return;
    const wasDone = completed.has(current._id);

    setSaving(true);
    try {
      const res = await fetch(
        `${baseUrl}/api/lessons/${current._id}/complete`,
        {
          method: wasDone ? "DELETE" : "POST",
          headers: authHeaders(),
        },
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Could not update progress");

      const newSet = new Set(json.data.completedLessonIds);
      setCompleted(newSet);

      const newDone = lessons.filter((l) => newSet.has(l._id)).length;
      if (wasDone) {
        toast.info("Marked as not completed");
      } else if (total > 0 && newDone === total) {
        toast.success(
          "🎉 All lessons complete. Course tests are now unlocked!",
        );
      } else {
        toast.success("Lesson completed");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ----- loading and error states -----
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 animate-pulse">
        <div className="h-32 bg-gray-900 rounded-2xl" />
        <div className="grid lg:grid-cols-[300px_1fr] gap-6">
          <div className="h-96 bg-gray-900 rounded-2xl" />
          <div className="h-96 bg-gray-900 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-xl mx-auto mt-20 px-6 py-8 rounded-2xl bg-gray-950 border border-gray-800 text-center space-y-4">
        <p className="text-red-300">{error || "Course not found"}</p>
        <Link
          to="/dashboard/courses"
          className="text-green-400 hover:underline"
        >
          Back to My Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Top bar */}
      <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="min-w-0">
            <nav className="text-sm text-gray-500 flex items-center gap-2">
              <Link to="/dashboard/courses" className="hover:text-green-400">
                My Courses
              </Link>
              <span>/</span>
              <span className="text-gray-300 truncate">
                {data.course.title}
              </span>
            </nav>
            <h1 className="text-2xl md:text-3xl font-bold mt-2">
              {data.course.title}
            </h1>
          </div>

          <div className="w-full md:w-80">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">
                {doneCount} of {total} lessons completed
              </span>
              <span className="font-semibold text-green-400">{percent}%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {total === 0 ? (
        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-12 text-center text-gray-400">
          This course doesn't have any lessons yet.
        </div>
      ) : (
        <div className="grid lg:grid-cols-[300px_1fr] gap-6 items-start">
          {/* Sidebar */}
          <aside className="bg-gray-950 border border-gray-800 rounded-2xl p-3 lg:sticky lg:top-24 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center gap-2 px-3 py-2">
              <BookOpen size={16} className="text-gray-500" />
              <SectionLabel>Lessons</SectionLabel>
            </div>

            <ul className="space-y-1">
              {lessons.map((l, i) => {
                const isActive = l._id === current?._id;
                const isLessonDone = completed.has(l._id);
                return (
                  <li key={l._id}>
                    <button
                      onClick={() => setCurrentId(l._id)}
                      className={`w-full flex items-center gap-3 text-left px-3 py-2.5 rounded-lg text-sm transition ${
                        isActive
                          ? "bg-green-500/10 text-white ring-1 ring-green-500/40"
                          : "text-gray-300 hover:bg-gray-800/70"
                      }`}
                    >
                      {isLessonDone ? (
                        <CheckCircle2
                          size={18}
                          className="text-green-400 shrink-0"
                        />
                      ) : (
                        <Circle size={18} className="text-gray-600 shrink-0" />
                      )}
                      <span className="flex-1 min-w-0 truncate">
                        {i + 1}. {l.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 pt-4 border-t border-gray-800 px-3 pb-2">
              <SectionLabel>Course tests</SectionLabel>
              <div className="mt-2 flex items-center gap-2 text-sm">
                {testsUnlocked ? (
                  <>
                    <ClipboardCheck size={16} className="text-green-400" />
                    <span className="text-gray-300">
                      {data.tests.length}{" "}
                      {data.tests.length === 1 ? "test" : "tests"} unlocked
                    </span>
                  </>
                ) : (
                  <>
                    <Lock size={16} className="text-gray-500" />
                    <span className="text-gray-500">
                      Locked · {remaining} lesson(s) left
                    </span>
                  </>
                )}
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="space-y-6 min-w-0">
            {/* Lesson */}
            <section className="bg-gray-950 border border-gray-800 rounded-2xl p-6 md:p-8 space-y-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm text-gray-500">
                    Lesson {currentIndex + 1} of {total}
                  </p>
                  <h2 className="text-2xl font-bold mt-1">{current.title}</h2>
                </div>
                {isDone && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/15 text-green-400 text-sm font-semibold">
                    <CheckCircle2 size={16} /> Completed
                  </span>
                )}
              </div>

              {/* Topics (accordion) */}
              <div className="space-y-3">
                <SectionLabel>Topics</SectionLabel>

                {current.topics.length === 0 ? (
                  <p className="text-gray-500 text-sm">
                    No topics for this lesson.
                  </p>
                ) : (
                  current.topics.map((t, ti) => (
                    <Accordion
                      key={t._id}
                      title={`${ti + 1}. ${t.title}`}
                      open={!!openTopics[t._id]}
                      onToggle={() => toggleTopic(t._id)}
                    >
                      {t.description ? (
                        <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                          {t.description}
                        </p>
                      ) : (
                        <p className="text-gray-500 text-sm">No description.</p>
                      )}
                    </Accordion>
                  ))
                )}
              </div>

              {/* PDF (accordion) */}
              <div className="space-y-3">
                <SectionLabel>Resources</SectionLabel>

                {current.pdfUrl ? (
                  <Accordion
                    title="Lesson PDF"
                    subtitle={current.pdfName}
                    icon={FileText}
                    open={pdfOpen}
                    onToggle={() => setPdfOpen((o) => !o)}
                  >
                    <div className="flex flex-wrap gap-3 mb-4">
                      <a
                        href={`${baseUrl}${current.pdfUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-700 hover:bg-gray-800 text-sm"
                      >
                        <ExternalLink size={16} /> Open in new tab
                      </a>
                      <a
                        href={`${baseUrl}${current.pdfUrl}`}
                        download
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-sm font-semibold"
                      >
                        <Download size={16} /> Download
                      </a>
                    </div>
                    <iframe
                      src={`${baseUrl}${current.pdfUrl}`}
                      title={current.pdfName || current.title}
                      className="w-full h-[70vh] rounded-xl bg-white"
                    />
                  </Accordion>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No PDF for this lesson.
                  </p>
                )}
              </div>

              {/* Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-gray-800">
                <button
                  onClick={() => goTo(currentIndex - 1)}
                  disabled={currentIndex <= 0}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-700 hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={18} /> Previous
                </button>

                <button
                  onClick={toggleComplete}
                  disabled={saving}
                  className={`inline-flex items-center gap-2 px-6 py-2 rounded-lg font-semibold disabled:opacity-60 ${
                    isDone
                      ? "bg-gray-800 hover:bg-gray-700 text-gray-200"
                      : "bg-green-500 hover:bg-green-600 text-white"
                  }`}
                >
                  {isDone ? (
                    <>
                      <CheckCircle2 size={18} /> Completed · Undo
                    </>
                  ) : (
                    "Mark as complete"
                  )}
                </button>

                <button
                  onClick={() => goTo(currentIndex + 1)}
                  disabled={currentIndex >= total - 1}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-700 hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Next <ChevronRight size={18} />
                </button>
              </div>
            </section>

            {/* Course tests */}
            <section className="bg-gray-950 border border-gray-800 rounded-2xl p-6 md:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <div
                  className={`p-2.5 rounded-xl ${
                    testsUnlocked
                      ? "bg-green-500/15 text-green-400"
                      : "bg-gray-800 text-gray-500"
                  }`}
                >
                  {testsUnlocked ? (
                    <ClipboardCheck size={20} />
                  ) : (
                    <Lock size={20} />
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-bold">Course tests</h2>
                  <p className="text-sm text-gray-400">
                    {testsUnlocked
                      ? "All lessons are complete. You can take the tests below."
                      : `Complete all lessons to unlock. ${remaining} ${remaining === 1 ? "lesson" : "lessons"} to go.`}
                  </p>
                </div>
              </div>

              {data.tests.length === 0 ? (
                <p className="text-gray-500 text-sm">
                  No tests have been added for this course yet.
                </p>
              ) : (
                <ul className="space-y-3">
                  {data.tests.map((t) => (
                    <li
                      key={t._id}
                      className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-gray-800 bg-gray-900/40"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold">{t.title}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {t.questionCount}{" "}
                          {t.questionCount === 1 ? "question" : "questions"} ·{" "}
                          {t.durationMinutes} min
                        </p>
                      </div>

                      {!testsUnlocked ? (
                        <span className="inline-flex items-center gap-2 text-sm text-gray-500">
                          <Lock size={16} /> Locked
                        </span>
                      ) : t.attempt ? (
                        <div className="flex items-center gap-4">
                          <span className="font-semibold text-green-400">
                            {t.attempt.score}/{t.attempt.totalQuestions} (
                            {t.attempt.percentage}%)
                          </span>
                          <Link
                            to={`/dashboard/tests/review/${t.attempt._id}`}
                            className="px-4 py-2 rounded-lg border border-gray-700 hover:bg-gray-800 text-sm"
                          >
                            View result
                          </Link>
                        </div>
                      ) : (
                        <Link
                          to={`/dashboard/tests/${t._id}/take`}
                          className="px-5 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold text-sm"
                        >
                          Start test
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <CourseAssistant courseId={id} />
          </main>
        </div>
      )}
    </div>
  );
};

export default CourseLearn;
