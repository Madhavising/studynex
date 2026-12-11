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
        py-14 sm:py-20 lg:py-32
        px-5 sm:px-6 lg:px-8
      "
    >
      {/* Background Spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background }}
      />

      {/* Ambient Glow */}
      <div
        className="
          absolute top-0 left-1/2 -translate-x-1/2
          w-[28rem] sm:w-[40rem] h-64
          bg-green-500/10 rounded-full blur-3xl
          pointer-events-none
        "
      />

      {/* Centered Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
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
              max-w-2xl mx-auto
            "
          >
            StudyNex empowers learners with hands-on training, real-world
            projects, and placement-focused programs.
          </p>
        </motion.div>

        {/* Centered Category Grid */}
        <div className="w-full max-w-4xl mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((cat) => {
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
                  min-h-[84px] sm:min-h-[96px]
                  flex flex-col sm:flex-row items-center justify-center sm:justify-start
                  gap-2 sm:gap-3
                  p-3.5 sm:p-4
                  rounded-xl
                  bg-white/[0.05]
                  border border-white/10
                  text-center sm:text-left
                  hover:bg-green-500/10
                  hover:border-green-500/40
                  transition-colors duration-300
                  cursor-pointer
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

        {/* Centered CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 sm:mt-10"
        >
          <button
            type="button"
            onClick={() => handleSelectChange()}
            className="
              group
              w-full sm:w-auto
              inline-flex items-center justify-center
              gap-3
              px-8 py-3.5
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
              cursor-pointer
            "
          >
            Start Learning
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </motion.div>

        {/* Centered Stats Strip */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="
            w-full max-w-4xl
            mt-10 sm:mt-12 pt-8
            border-t border-white/10
            grid grid-cols-2 sm:grid-cols-4
            gap-6 sm:gap-4
          "
        >
          {statsData.map((stat, index) => (
            <div key={stat.label} className="min-w-0">
              <h4
                className="
                  text-2xl sm:text-3xl
                  font-extrabold
                  tracking-tight
                  text-white
                "
              >
                {counts[index]}
                <span className="text-green-400">{stat.suffix}</span>
              </h4>

              <p
                className="
                  text-xs sm:text-sm
                  text-gray-400
                  mt-1
                  font-medium
                "
              >
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div> */}
      </div>
    </section>
  );
};

export default CoursesHero;
