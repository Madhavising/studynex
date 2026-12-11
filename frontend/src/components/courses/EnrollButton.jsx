import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { baseUrl, authHeaders } from "../../api";
import { useAuth } from "../../context/AuthContext";

const EnrollButton = ({ courseId, className = "", alreadyEnrolled = false }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled, setEnrolled] = useState(alreadyEnrolled);
  const [message, setMessage] = useState("");

  // Keep in sync when the enrollment status finishes loading
  useEffect(() => {
    setEnrolled(alreadyEnrolled);
  }, [alreadyEnrolled]);

  const handleEnroll = async () => {
    setMessage("");

    if (!user) {
      navigate("/login");
      return;
    }

    if (user.role !== "student") {
      setMessage("Only students can enroll in courses.");
      return;
    }

    setEnrolling(true);
    try {
      const res = await fetch(`${baseUrl}/api/courses/${courseId}/enroll`, {
        method: "POST",
        headers: authHeaders(),
      });
      const json = await res.json();

      if (res.status === 409) {
        setEnrolled(true);
        setMessage("You are already enrolled in this course.");
        return;
      }
      if (!res.ok) throw new Error(json.message || "Enrollment failed");

      setEnrolled(true);
      setMessage("Enrolled successfully! Find this course under My Courses on your dashboard.");
    } catch (err) {
      setMessage(err.message || "Could not connect to server");
    } finally {
      setEnrolling(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleEnroll}
        disabled={!courseId || enrolling || enrolled}
        className={className}
      >
        {enrolled ? "Enrolled ✓" : enrolling ? "Enrolling..." : "Enroll now"}
      </button>
      {message && <p className="mt-3 text-sm text-gray-300">{message}</p>}
    </div>
  );
};

export default EnrollButton;