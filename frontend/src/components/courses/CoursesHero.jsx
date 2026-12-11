import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";

import {
  BookOpen,
  ShieldCheck,
  BarChart,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const categories = [
  { name: "Development", icon: BookOpen },
  { name: "Data Science", icon: BarChart },
  { name: "Cyber Security", icon: ShieldCheck },
  { name: "Health & Safety", icon: GraduationCap },
];

const statsData = [
  { value: 50, suffix: "+", label: "Courses" },
  { value: 10000, suffix: "+", label: "Students" },
  { value: 4.8, suffix: "★", label: "Rating" },
  { value: 95, suffix: "%", label: "Completion" },
];

const formatCount = (value, index) => {
  if (index === 1) {
    return Math.floor(value / 1000) + "K";
  }

  if (index === 2) {
    return value.toFixed(1);
  }

  return Math.floor(value);
};

const CoursesHero = ({ handleSelectChange }) => {
  const [counts, setCounts] = useState(statsData.map(() => 0));

  // Animated Statistics
  useEffect(() => {
    const duration = 1500;
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCounts(
        statsData.map((stat, index) =>
          formatCount(stat.value * progress, index),
        ),
      );

      if (progress >= 1) {
        clearInterval(interval);
      }
    }, 16);

    return () => clearInterval(interval);
  }, []);

  // Mouse Spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const background = useMotionTemplate`
    radial-gradient(
      circle at ${mouseX}px ${mouseY}px,
      rgba(34,197,94,0.12),
      transparent 45%
    )
  `;

  return (
    <section
      onMouseMove={(e) => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }}
      className="
        relative isolate
        w-full overflow-hidden
        bg-gray-950 text-white
        py-12 sm:py-16 lg:py-24
        px-6 sm:px-6 lg:px-8
      "
    >
      {/* Background Spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background }}
      />

      {/* Background Decoration */}
      <div
        className="
        absolute -top-32 -right-32
        w-72 h-72 sm:w-96 sm:h-96
        bg-green-500/10 rounded-full blur-3xl
        pointer-events-none
      "
      />

      <div
        className="
        relative z-10
        max-w-7xl mx-auto
        grid grid-cols-1 lg:grid-cols-2
        gap-10 sm:gap-14 lg:gap-16
        items-center
      "
      >
        {/* LEFT CONTENT */}
        <div className="min-w-0">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1
              className="
              text-[32px]
              sm:text-4xl
              lg:text-5xl
              xl:text-[56px]
              font-extrabold
              leading-[1.15]
              tracking-tight
            "
            >
              Future-Ready Skills for
              <span className="block text-green-400 mt-2">Real Careers</span>
            </h1>

            <p
              className="
              mt-4 sm:mt-6
              text-gray-400
              text-sm sm:text-base lg:text-lg
              leading-relaxed
              max-w-xl
            "
            >
              StudyNex empowers learners with hands-on training, real-world
              projects, and placement-focused programs.
            </p>
          </motion.div>
          {/* CATEGORY CARDS */}
          <div className="mt-9 sm:mt-12">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {categories.map((cat, index) => {
                const Icon = cat.icon;

                return (
                  <motion.button
                    key={cat.name}
                    type="button"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSelectChange(cat.name)}
                    className="
                      min-w-0
                      min-h-[76px] sm:min-h-[88px]
                      flex items-center
                      gap-2.5 sm:gap-3
                      p-3 sm:p-4
                      rounded-xl
                      bg-white/[0.05]
                      border border-white/10
                      text-left
                      hover:bg-green-500/10
                      hover:border-green-500/40
                      transition-colors duration-300
                    "
                  >
                    <div
                      className="
                      w-9 h-9 sm:w-10 sm:h-10
                      shrink-0
                      flex items-center justify-center
                      rounded-lg
                      bg-green-500/10
                      text-green-400
                    "
                    >
                      <Icon size={20} />
                    </div>

                    <span
                      className="
                      min-w-0
                      text-xs sm:text-sm
                      font-semibold
                      leading-snug
                      text-gray-200
                    "
                    >
                      {cat.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-7 sm:mt-9"
          >
            <button
              onClick={handleSelectChange}
              className="
                group
                w-full sm:w-auto
                inline-flex items-center justify-center
                gap-3
                px-7 py-3.5
                rounded-xl
                bg-green-500
                text-black
                text-sm sm:text-base
                font-bold
                shadow-lg shadow-green-500/20
                hover:bg-green-400
                hover:-translate-y-0.5
                active:scale-[0.98]
                transition-all duration-300
              "
            >
              Start Learning
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </motion.div>
        </div>

        {/* RIGHT PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="w-full min-w-0"
        >
          <div
            className="
            bg-white
            text-gray-900
            rounded-2xl sm:rounded-3xl
            shadow-2xl
            p-5 sm:p-7 lg:p-9
          "
          >
            {/* Panel Heading */}
            <div>
              <span
                className="
                inline-block
                px-3 py-1
                rounded-full
                bg-green-50
                text-green-700
                text-xs font-bold
                mb-3
              "
              >
                WHY STUDYNEX
              </span>

              <h3
                className="
                text-xl sm:text-2xl
                font-bold tracking-tight
              "
              >
                Why Choose StudyNex?
              </h3>

              <p
                className="
                text-gray-500
                mt-2
                text-xs sm:text-sm
                leading-relaxed
              "
              >
                Structured career-oriented programs designed by industry
                experts.
              </p>
            </div>

            {/* Benefits */}
            <div className="mt-6 sm:mt-8 space-y-5">
              {[
                "Industry-Aligned Curriculum",
                "Hands-On Project Experience",
                "Career & Placement Support",
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-3 sm:gap-4">
                  <div
                    className="
                    w-9 h-9 sm:w-10 sm:h-10
                    shrink-0
                    flex items-center justify-center
                    rounded-lg
                    bg-green-100
                    text-green-700
                    font-bold text-xs sm:text-sm
                  "
                  >
                    0{index + 1}
                  </div>

                  <p
                    className="
                    text-xs sm:text-sm
                    font-semibold
                    text-gray-700
                  "
                  >
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* STATS */}
            <div
              className="
              border-t border-gray-200
              mt-7 sm:mt-9
              pt-6 sm:pt-7
              grid grid-cols-2
              gap-x-4 gap-y-6
            "
            >
              {statsData.map((stat, index) => (
                <div key={stat.label} className="min-w-0">
                  <h4
                    className="
                    text-2xl sm:text-3xl
                    font-extrabold
                    tracking-tight
                    text-gray-900
                  "
                  >
                    {counts[index]}
                    <span className="text-green-600">{stat.suffix}</span>
                  </h4>

                  <p
                    className="
                    text-[11px] sm:text-xs
                    text-gray-500
                    mt-1
                    font-medium
                  "
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoursesHero;
