import { useEffect, useState } from "react";
import { baseUrl } from "../api";

export default function useCourse(slug) {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${baseUrl}/api/courses/slug/${slug}`);
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Failed to load course");
        if (!cancelled) setCourse(json.data);
      } catch (err) {
        if (!cancelled) setError(err.message || "Could not connect to server");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return { course, loading, error };
}