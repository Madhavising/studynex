import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const courses = [
  {
    title: "Full Stack Web Development",
    category: "Development",
    duration: "12 Weeks",
    level: "Intermediate",
    path: "/courses/full-stack",
  },
  {
    title: "React & Frontend Engineering",
    category: "Development",
    duration: "8 Weeks",
    level: "Beginner",
    path: "/courses/react-frontend",
  },
  {
    title: "Backend Development with Node.js",
    category: "Development",
    duration: "10 Weeks",
    level: "Intermediate",
    path: "/courses/node-backend",
  },
  {
    title: "Mobile App Development",
    category: "Development",
    duration: "9 Weeks",
    level: "Intermediate",
    path: "/courses/mobile-app",
  },
  {
    title: "Data Science & Analytics",
    category: "Data Science",
    duration: "10 Weeks",
    level: "Beginner",
    path: "/courses/data-science",
  },
  {
    title: "Machine Learning with Python",
    category: "Data Science",
    duration: "12 Weeks",
    level: "Advanced",
    path: "/courses/machine-learning",
  },
  {
    title: "Business Intelligence & Power BI",
    category: "Data Science",
    duration: "6 Weeks",
    level: "Beginner",
    path: "/courses/power-bi",
  },
  {
    title: "AI & Deep Learning",
    category: "Data Science",
    duration: "14 Weeks",
    level: "Advanced",
    path: "/courses/ai-deep-learning",
  },
  {
    title: "Door Supervisor Training",
    category: "Security",
    duration: "6 Weeks",
    level: "Beginner",
    path: "/courses/door-supervisor",
  },
  {
    title: "Security Guard Certification",
    category: "Security",
    duration: "4 Weeks",
    level: "Beginner",
    path: "/courses/security-guard",
  },
  {
    title: "Cyber Security Professional",
    category: "Security",
    duration: "10 Weeks",
    level: "Advanced",
    path: "/courses/cyber-security",
  },
  {
    title: "CCTV Operator Course",
    category: "Security",
    duration: "5 Weeks",
    level: "Intermediate",
    path: "/courses/cctv-operator",
  },
  {
    title: "First Aid & Emergency Response",
    category: "Health & Safety",
    duration: "2 Weeks",
    level: "Beginner",
    path: "/courses/first-aid",
  },
  {
    title: "Workplace Health & Safety",
    category: "Health & Safety",
    duration: "4 Weeks",
    level: "Beginner",
    path: "/courses/workplace-safety",
  },
  {
    title: "Fire Marshal Training",
    category: "Health & Safety",
    duration: "3 Weeks",
    level: "Intermediate",
    path: "/courses/fire-marshal",
  },
];

const categories = [
  "All Courses",
  "Development",
  "Data Science",
  "Security",
  "Health & Safety",
];

const CoursesSection = ({ scrollRef }) => {
  const [activeCategory, setActiveCategory] = useState("All Courses");
  const navigate = useNavigate();

  const filteredCourses =
    activeCategory === "All Courses"
      ? courses
      : courses.filter((course) => course.category === activeCategory);

  return (
    <section ref={scrollRef} className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white uppercase tracking-wide">
            Professional Training Programs
          </h2>
          <div className="w-24 h-1 bg-green-500 mx-auto mt-4"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Industry-certified training courses designed to meet security,
            safety, and compliance standards.
          </p>
        </motion.div>

      
        {/* Category Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
        ${
          activeCategory === category
            ? "bg-green-600 text-white shadow-md scale-105"
            : "bg-white border border-gray-300 text-gray-700 hover:bg-green-50 hover:border-green-400"
        }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-8">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-md overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-64 object-cover"
                />

                {/* Category Tag */}
                <span className="absolute top-4 left-4 bg-green-600 text-white text-xs font-semibold px-3 py-1 uppercase tracking-wide">
                  {course.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 uppercase">
                  {course.title}
                </h3>

                <p className="text-sm text-gray-600 mt-3">
                  Duration: {course.duration}
                </p>

                {/* Divider */}
                <div className="w-full h-px bg-gray-200 my-5"></div>

                {/* CTA */}
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => navigate(course.path)}
                    className="bg-green-600 text-white px-5 py-2 text-sm font-semibold uppercase tracking-wide hover:bg-green-700 transition"
                  >
                    Enroll Now
                  </button>

                  <button
                    onClick={() => navigate(course.path)}
                    className="text-green-600 text-sm font-semibold uppercase hover:underline"
                  >
                    Details →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
