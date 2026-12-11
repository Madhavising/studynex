import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { baseUrl, authHeaders } from "../api";
import { toast } from "react-toastify";

const formatTime = (totalSeconds) => {
  const m = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (totalSeconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

const TakeTest = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [answers, setAnswers] = useState({}); // { questionId: optionIndex }
  const [secondsLeft, setSecondsLeft] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Refs so the timer always submits the latest answers
  const answersRef = useRef({});
  const submittingRef = useRef(false);

  // Load the test (answers are never included here)
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/tests/${id}/attempt`, {
          headers: authHeaders(),
        });
        const json = await res.json();
        if (!res.ok)
          throw new Error(json.message || "Could not open this test");
        setTest(json.data);
        setSecondsLeft(json.data.durationMinutes * 60);
      } catch (err) {
        setLoadError(err.message || "Could not connect to server");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const selectOption = (questionId, optionIndex) => {
    const next = { ...answersRef.current, [questionId]: optionIndex };
    answersRef.current = next;
    setAnswers(next);
  };

  const submitTest = useCallback(async () => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    setSubmitError("");

    const payload = {
      answers: Object.entries(answersRef.current).map(
        ([questionId, selectedOptionIndex]) => ({
          questionId,
          selectedOptionIndex,
        }),
      ),
    };

    try {
      const res = await fetch(`${baseUrl}/api/tests/${id}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Submission failed");
      toast.success("Test submitted successfully");
      navigate(`/dashboard/tests/review/${json.data.attemptId}`, {
        replace: true,
      });
    } catch (err) {
      setSubmitError(err.message || "Could not connect to server");
      toast.error(err.message || "Could not connect to server");
      submittingRef.current = false;
      setSubmitting(false);
    }
  }, [id, navigate]);

  // Countdown
  useEffect(() => {
    if (!test || submitting) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [test, submitting]);

  // Auto-submit when time runs out
  useEffect(() => {
    if (test && secondsLeft === 0 && !submittingRef.current) {
      submitTest();
    }
  }, [secondsLeft, test, submitTest]);

  const handleManualSubmit = () => {
    const answeredCount = Object.keys(answersRef.current).length;
    const unanswered = test.questions.length - answeredCount;
    const message =
      unanswered > 0
        ? `You have ${unanswered} unanswered question(s). Submit anyway? You cannot change answers afterwards.`
        : "Submit your test now? You cannot change your answers afterwards.";
    if (window.confirm(message)) submitTest();
  };

  if (loading) {
    return <p className="text-center py-24 text-gray-400">Loading test...</p>;
  }

  if (loadError) {
    return (
      <div className="max-w-xl mx-auto mt-20 px-6 py-8 rounded-2xl bg-gray-950 border border-gray-800 text-center space-y-4">
        <p className="text-red-300">{loadError}</p>
        <Link to="/dashboard/tests" className="text-green-400 hover:underline">
          Back to my tests
        </Link>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const lowTime = secondsLeft !== null && secondsLeft <= 60;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      {/* Sticky header with timer */}
      <div className="sticky top-4 z-10 flex flex-wrap items-center justify-between gap-4 bg-gray-950/95 border border-gray-800 rounded-2xl p-5 backdrop-blur">
        <div>
          <p className="text-xs uppercase tracking-wide text-green-400">
            {test.course?.title}
          </p>
          <h1 className="text-xl font-bold">{test.title}</h1>
          <p className="text-sm text-gray-400">
            {answeredCount}/{test.questions.length} answered
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">Time left</p>
          <p
            className={`text-2xl font-mono font-bold ${lowTime ? "text-red-400" : "text-white"}`}
          >
            {secondsLeft !== null ? formatTime(secondsLeft) : "--:--"}
          </p>
        </div>
      </div>

      {submitError && (
        <div className="px-4 py-3 rounded-lg bg-red-900/40 text-red-300">
          {submitError}
        </div>
      )}

      {/* Questions */}
      {test.questions.map((q, qi) => (
        <div
          key={q._id}
          className="bg-gray-950 border border-gray-800 rounded-2xl p-6 space-y-4"
        >
          <p className="font-semibold">
            <span className="text-gray-500 mr-2">{qi + 1}.</span>
            {q.questionText}
          </p>
          <div className="space-y-2">
            {q.options.map((opt, oi) => {
              const selected = answers[q._id] === oi;
              return (
                <label
                  key={oi}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
                    selected
                      ? "border-green-500 bg-green-500/10"
                      : "border-gray-800 hover:border-gray-600"
                  } ${submitting ? "pointer-events-none opacity-60" : ""}`}
                >
                  <input
                    type="radio"
                    name={q._id}
                    checked={selected}
                    onChange={() => selectOption(q._id, oi)}
                    className="accent-green-500"
                  />
                  <span>{opt}</span>
                </label>
              );
            })}
          </div>
        </div>
      ))}

      <div className="flex justify-end">
        <button
          onClick={handleManualSubmit}
          disabled={submitting}
          className="px-8 py-3 rounded-lg bg-green-500 hover:bg-green-600 font-semibold disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit test"}
        </button>
      </div>
    </div>
  );
};

export default TakeTest;
