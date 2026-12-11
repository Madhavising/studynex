import { useEffect, useState } from "react";
import { baseUrl, authHeaders } from "../api";

export default function useMyEnrollments(enabled = true) {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(enabled);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${baseUrl}/api/courses/my/enrollments`, {
          headers: authHeaders(),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Failed to load enrollments");
        if (!cancelled) setEnrollments(json.data);
      } catch {
        // Not critical: the enroll button still works without this
        if (!cancelled) setEnrollments([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { enrollments, loading };
}