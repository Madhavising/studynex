import { Link, useParams } from "react-router-dom";
import useCourse from "../hooks/useCourse";
import useMyEnrollments from "../hooks/useMyEnrollments";
import { useAuth } from "../context/AuthContext";
import EnrollButton from "../components/courses/EnrollButton";

const capitalize = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

const CourseDetail = () => {
  const { slug } = useParams();
  const { user } = useAuth();
  const { course, loading, error } = useCourse(slug);

  const isStudent = user?.role === "student";
  const { enrollments } = useMyEnrollments(isStudent);

  if (loading) {
    return <p className="text-center py-24 text-gray-400">Loading course...</p>;
  }

  if (error || !course) {
    return (
      <div className="text-center py-24 px-6">
        <h1 className="text-3xl font-bold mb-4">Course not found</h1>
        <p className="text-gray-400 mb-6">
          {error || "This course may have been removed or is not available."}
        </p>
        <Link to="/courses" className="text-green-400 hover:underline">
          Back to all courses
        </Link>
      </div>
    );
  }

  const alreadyEnrolled = enrollments.some((e) => e.course?._id === course._id);
  const lessons = course.lessons || [];

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-16">
      {/* Hero */}
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div>
          {course.thumbnail ? (
            <img src={course.thumbnail} alt={course.title} className="w-full rounded-2xl shadow-lg" />
          ) : (
            <div className="w-full h-64 rounded-2xl flex items-center justify-center p-6 text-center text-3xl font-bold bg-gradient-to-br from-green-700 to-gray-900">
              {course.title}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap gap-2 text-xs mb-3">
              <span className="px-2 py-1 rounded-full bg-green-500/15 text-green-400">
                {capitalize(course.difficulty)}
              </span>
              {course.category && (
                <span className="px-2 py-1 rounded-full bg-gray-800 text-gray-300">{course.category}</span>
              )}
            </div>
            <h1 className="text-4xl font-extrabold">{course.title}</h1>
          </div>

          <p className="text-gray-300 leading-relaxed whitespace-pre-line">{course.description}</p>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <p className="text-gray-400 text-sm">Duration</p>
              <p className="font-semibold">{course.duration || "—"}</p>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <p className="text-gray-400 text-sm">Lessons</p>
              <p className="font-semibold">{lessons.length}</p>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <p className="text-gray-400 text-sm">Price</p>
              <p className="font-semibold">₹ {Number(course.price).toFixed(2)}</p>
            </div>
          </div>

          <EnrollButton
            courseId={course._id}
            alreadyEnrolled={alreadyEnrolled}
            className="w-full md:w-auto px-8 py-3 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed"
          />

          {alreadyEnrolled && (
            <Link to="/dashboard/courses" className="inline-block text-green-400 hover:underline">
              Go to My Courses →
            </Link>
          )}
        </div>
      </div>

      {/* Curriculum: lesson names and topic titles only */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-bold">Course curriculum</h2>
          <p className="text-sm text-gray-400">
            {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}
          </p>
        </div>

        {lessons.length === 0 ? (
          <p className="text-gray-400">The curriculum for this course will be added soon.</p>
        ) : (
          <ol className="space-y-4">
            {lessons.map((lesson, i) => (
              <li key={lesson._id} className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold">
                  <span className="text-green-400 mr-2">{i + 1}.</span>
                  {lesson.title}
                </h3>
                {lesson.topics?.length > 0 && (
                  <ul className="mt-3 ml-7 list-disc text-gray-400 space-y-1">
                    {lesson.topics.map((t) => (
                      <li key={t._id}>{t.title}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
};

export default CourseDetail;