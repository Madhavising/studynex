import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Clock3,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { baseUrl } from "../../api";
import Select from "react-select";

const capitalize = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

const customSelectStyles = {
  control: (base, state) => ({
    ...base,
    backgroundColor: "#111827",
    borderColor: state.isFocused ? "#22c55e" : "#374151",
    borderRadius: "8px",
    minHeight: "42px",
    boxShadow: "none",
    cursor: "pointer",
    "&:hover": {
      borderColor: "#22c55e",
    },
  }),

  menu: (base) => ({
    ...base,
    backgroundColor: "#111827",
    border: "1px solid #374151",
    borderRadius: "10px",
    overflow: "hidden",
    zIndex: 50,
  }),

  menuList: (base) => ({
    ...base,
    padding: "5px",
    backgroundColor: "#111827",
  }),

  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? "#166534"
      : state.isFocused
        ? "#1f2937"
        : "transparent",
    color: "#f9fafb",
    cursor: "pointer",
    fontSize: "13px",
    padding: "10px 12px",
    borderRadius: "6px",
    "&:active": {
      backgroundColor: "#166534",
    },
  }),

  singleValue: (base) => ({
    ...base,
    color: "#f9fafb",
    fontSize: "13px",
    fontWeight: 500,
  }),

  placeholder: (base) => ({
    ...base,
    color: "#9ca3af",
    fontSize: "13px",
  }),

  input: (base) => ({
    ...base,
    color: "#ffffff",
  }),

  noOptionsMessage: (base) => ({
    ...base,
    color: "#9ca3af",
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),

  dropdownIndicator: (base, state) => ({
    ...base,
    color: state.isFocused ? "#22c55e" : "#9ca3af",
    "&:hover": {
      color: "#22c55e",
    },
  }),

  clearIndicator: (base) => ({
    ...base,
    color: "#9ca3af",
    "&:hover": {
      color: "#ef4444",
    },
  }),
};

const CourseCatalog = ({ showControls = false }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/courses/public`);
        const json = await res.json();

        if (!res.ok) {
          throw new Error(json.message || "Failed to load courses");
        }

        setCourses(json.data || []);
      } catch (err) {
        setError(err.message || "Could not connect to server");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const categories = useMemo(
    () => [...new Set(courses.map((c) => c.category).filter(Boolean))].sort(),
    [courses],
  );

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = courses.filter((c) => {
      if (q && !`${c.title} ${c.description || ""}`.toLowerCase().includes(q)) {
        return false;
      }

      if (category !== "all" && c.category !== category) return false;
      if (difficulty !== "all" && c.difficulty !== difficulty) return false;

      return true;
    });

    const sorted = [...list];

    if (sort === "title") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sort === "price-low") {
      sorted.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      sorted.sort((a, b) => b.price - a.price);
    }

    if (sort === "lessons") {
      sorted.sort((a, b) => b.lessonCount - a.lessonCount);
    }

    return sorted;
  }, [courses, search, category, difficulty, sort]);

  const filtersActive = search || category !== "all" || difficulty !== "all";

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setDifficulty("all");
    setSort("newest");
  };

  const selectClass =
    "w-full sm:w-auto min-w-0 px-3 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-200 text-sm outline-none focus:border-green-500";

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="rounded-2xl bg-gray-950 border border-gray-800 overflow-hidden animate-pulse"
          >
            <div className="h-28 sm:h-44 bg-gray-800" />
            <div className="p-3 sm:p-5 space-y-3">
              <div className="h-3 w-1/2 rounded bg-gray-800" />
              <div className="h-4 w-full rounded bg-gray-800" />
              <div className="h-3 w-2/3 rounded bg-gray-800" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 px-4">
        <p className="text-red-400">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 text-green-400 text-sm hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 px-0 md:px-0 sm:space-y-8">
      {/* SECTION HEADING */}
      <div className="flex flex-col items-center justify-center text-center gap-3">
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-7 h-[2px] bg-green-500" />
            <span className="text-green-400 text-xs sm:text-sm font-semibold uppercase tracking-[2px]">
              Start Learning
            </span>
            <span className="w-7 h-[2px] bg-green-500" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
            Explore Our <span className="text-green-400">Courses</span>
          </h2>

          <p className="text-gray-400 text-xs sm:text-sm mt-2 max-w-xl">
            Learn new skills, build confidence and move towards your goals.
          </p>
        </div>

        {/* <span className="text-xs sm:text-sm text-gray-400">
    {courses.length} courses available
  </span> */}
      </div>

      {/* SEARCH AND FILTERS */}
      {showControls && (
        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-3 sm:p-5 space-y-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white placeholder:text-gray-500 outline-none focus:border-green-500"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {/* CATEGORY */}
            {/* <Select
              options={[
                { value: "all", label: "All Categories" },
                ...categories.map((c) => ({
                  value: c,
                  label: c,
                })),
              ]}
              value={{
                value: category,
                label: category === "all" ? "All Categories" : category,
              }}
              onChange={(option) => setCategory(option.value)}
              styles={customSelectStyles}
              isSearchable
              className="text-sm"
              classNamePrefix="course-select"
            /> */}

            {/* DIFFICULTY */}
            <Select
              options={[
                { value: "all", label: "All Levels" },
                { value: "beginner", label: "Beginner" },
                { value: "intermediate", label: "Intermediate" },
                { value: "advanced", label: "Advanced" },
              ]}
              value={{
                value: difficulty,
                label:
                  difficulty === "all" ? "All Levels" : capitalize(difficulty),
              }}
              onChange={(option) => setDifficulty(option.value)}
              styles={customSelectStyles}
              isSearchable={false}
              className="text-sm"
              classNamePrefix="course-select"
            />

            {/* SORT */}
            <Select
              options={[
                { value: "newest", label: "Newest First" },
                { value: "title", label: "Title A–Z" },
                { value: "price-low", label: "Price: Low to High" },
                { value: "price-high", label: "Price: High to Low" },
                { value: "lessons", label: "Most Lessons" },
              ]}
              value={{
                value: sort,
                label: {
                  newest: "Newest First",
                  title: "Title A–Z",
                  "price-low": "Price: Low to High",
                  "price-high": "Price: High to Low",
                  lessons: "Most Lessons",
                }[sort],
              }}
              onChange={(option) => setSort(option.value)}
              styles={customSelectStyles}
              isSearchable={false}
              className="text-sm"
              classNamePrefix="course-select"
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-gray-400">
              Showing {visible.length} of {courses.length}
            </span>

            {filtersActive && (
              <button
                onClick={clearFilters}
                className="text-xs text-green-400 hover:text-green-300 font-medium"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      )}

      {/* COURSE GRID */}
      {visible.length === 0 ? (
        <div className="text-center py-16 bg-gray-950 rounded-2xl border border-gray-800">
          <BookOpen className="mx-auto text-gray-600 mb-3" size={35} />
          <p className="text-gray-300 font-semibold">
            {courses.length === 0
              ? "No courses available yet."
              : "No courses found."}
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Try exploring another course.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
          {visible.map((course) => (
            <article
              key={course._id}
              className="group min-w-0 flex flex-col overflow-hidden rounded-xl sm:rounded-2xl bg-gray-950 border border-gray-800 hover:border-green-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/10"
            >
              {/* COURSE IMAGE */}
              <Link
                to={`/courses/${course.slug}`}
                className="relative block overflow-hidden bg-gray-900"
              >
                {course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    loading="lazy"
                    className="w-full h-[105px] xs:h-32 sm:h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="h-[105px] sm:h-44 flex flex-col items-center justify-center p-2 sm:p-4 text-center bg-gradient-to-br from-green-800 via-gray-900 to-black">
                    <BookOpen className="w-6 h-6 sm:w-10 sm:h-10 text-green-300 mb-2 shrink-0" />

                    <span className="text-xs sm:text-lg font-bold text-white line-clamp-2 leading-tight">
                      {course.title}
                    </span>
                  </div>
                )}

                {/* DIFFICULTY BADGE */}
                <span className="absolute top-2 left-2 px-2 py-1 rounded-md bg-black/75 backdrop-blur-md text-[9px] sm:text-xs font-semibold text-green-300">
                  {capitalize(course.difficulty)}
                </span>
              </Link>

              {/* COURSE DETAILS */}
              <div className="flex flex-col flex-1 p-2.5 sm:p-4 lg:p-5 gap-2 sm:gap-3">
                {/* CATEGORY */}
                {/* {course.category && (
                  <span className="w-fit max-w-full truncate text-[9px] sm:text-xs text-gray-400 bg-gray-900 border border-gray-800 rounded-full px-2 py-1">
                    {course.category}
                  </span>
                )} */}

                {/* TITLE */}
                <Link to={`/courses/${course.slug}`}>
                  <h3 className="text-[13px] sm:text-base lg:text-lg font-bold leading-snug text-white line-clamp-2 group-hover:text-green-400 transition-colors min-h-[36px] sm:min-h-[48px]">
                    {course.title}
                  </h3>
                </Link>

                {/* DESCRIPTION */}
                {/* DESCRIPTION - Hidden on mobile */}
                <p className="hidden sm:block text-sm text-gray-400 leading-relaxed truncate sm:line-clamp-2 line-clamp-2">
                  {course.description ||
                    "Explore this course and start learning new skills."}
                </p>

                {/* COURSE META */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] sm:text-xs text-gray-400 pt-1">
                  <span className="flex items-center gap-1">
                    <BookOpen size={12} className="text-green-400" />
                    {course.lessonCount || 0} lessons
                  </span>

                  {course.duration && (
                    <span className="flex items-center gap-1">
                      <Clock3 size={12} className="text-green-400" />
                      {course.duration}
                    </span>
                  )}
                </div>

                {/* PRICE AND BUTTON */}
                <div className="mt-auto pt-3 border-t border-gray-800 flex flex-col gap-2">
                  <span className="text-sm sm:text-lg font-extrabold text-white">
                    {Number(course.price || 0) === 0
                      ? "FREE"
                      : `₹ ${Number(course.price).toFixed(2)}`}
                  </span>

                  <Link
                    to={`/courses/${course.slug}`}
                    className="w-full flex items-center justify-center gap-1.5 py-2 sm:py-2.5 px-2 rounded-lg bg-green-500 hover:bg-green-400 text-black text-[10px] sm:text-sm font-bold transition-all"
                  >
                    View Course
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseCatalog;
