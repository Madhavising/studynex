import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  ShieldCheck,
  Brain,
  HeartPulse,
  ArrowRight,
} from "lucide-react";

const sections = [
  {
    title: "Development",
    icon: <BookOpen size={24} />,
    items: [
      "Full Stack Development",
      "React & Frontend Engineering",
      "Backend with Node.js",
    ],
  },
  {
    title: "Data Science",
    icon: <Brain size={24} />,
    items: ["Machine Learning", "AI & Deep Learning", "Business Intelligence"],
  },
  {
    title: "Security",
    icon: <ShieldCheck size={24} />,
    items: ["Door Supervisor", "CCTV Operator", "Cyber Security Professional"],
  },
  {
    title: "Health & Safety",
    icon: <HeartPulse size={24} />,
    items: ["First Aid", "Fire Marshal Training", "Workplace Safety"],
  },
];

const PopularLinks = () => {
  return (
    <section className="bg-gray-950 text-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            Explore Learning Paths
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm lg:text-base mt-2 sm:mt-4 max-w-xl mx-auto">
            Discover top categories and trending professional courses.
          </p>
        </div>

        {/* App-style Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-7">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col min-w-0 min-h-[220px] sm:min-h-[250px] lg:min-h-[290px] bg-gray-900 p-3.5 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl border border-gray-800 hover:border-green-500/60 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300 cursor-pointer"
            >
              {/* Icon */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-green-500/10 text-green-400 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-green-500/20 transition-colors">
                {section.icon}
              </div>

              {/* Title */}
              <h3 className="text-sm sm:text-base lg:text-xl font-semibold mb-3 sm:mb-4 leading-snug group-hover:text-green-400 transition-colors">
                {section.title}
              </h3>

              {/* Items */}
              <ul className="space-y-2 sm:space-y-2.5 text-gray-400 text-[11px] sm:text-xs lg:text-sm leading-relaxed">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-1.5 group/item hover:text-white transition-colors"
                  >
                    <span className="text-green-500 mt-0.5 shrink-0">•</span>
                    <span className="min-w-0">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* AI Assistant Section */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.25 }}
          className="mt-10 sm:mt-14 lg:mt-20 bg-gradient-to-r from-green-700 to-emerald-900 p-5 sm:p-8 lg:p-10 rounded-2xl text-center"
        >
          <h3 className="text-lg sm:text-2xl font-bold">
            Not Sure Where to Start?
          </h3>

          <p className="mt-2 sm:mt-4 text-green-100/90 text-xs sm:text-sm lg:text-base max-w-xl mx-auto leading-relaxed">
            Let our AI Learning Assistant recommend the best course for your
            career goals.
          </p>

          <button className="mt-5 sm:mt-6 w-full sm:w-auto bg-white text-green-700 px-6 sm:px-8 py-3 rounded-xl text-sm sm:text-base font-semibold hover:bg-green-50 active:scale-[0.98] transition">
            Ask StudyNex AI
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularLinks;
