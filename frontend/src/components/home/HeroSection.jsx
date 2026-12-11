import React from "react";
import { FaArrowRight } from "react-icons/fa";

const features = [
  {
    img: "unlimited-exams.svg",
    title: "Code-First Notes",
    desc: "Learn by writing real code.",
  },
  {
    img: "same-day-results.svg",
    title: "Learning Paths",
    desc: "Step-by-step developer tracks.",
  },
  {
    img: "top-rated-instructor.svg",
    title: "Real Projects",
    desc: "Build industry-ready projects.",
  },
  {
    img: "nationwide-location.svg",
    title: "Interview Prep",
    desc: "Practice coding & core concepts.",
  },
];

const HeroSection = ({ handleSelectChange }) => {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 to-black text-white py-12 sm:py-32 px-6 lg:px-16 xl:px-24 overflow-hidden">
      <div className="relative max-w-4xl  mx-auto flex flex-col items-center text-center space-y-6 sm:space-y-8 animate-fade-in">
        

        {/* Main Heading */}
        <div className="space-y-4 mt-4 sm:mt-10">
          <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold leading-tight tracking-tight">
            A Coding-First EdTech Platform for
            <span className="block text-green-400 mt-2">
              Modern Developers
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Code-first learning with practical notes, projects, and clear
            paths for developers at every level. Built for learners who grow
            by writing code.
          </p>
        </div>

        {/* Centered Feature Grid */}
        <div className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
          {features.map((feature, index) => (
            <div
              key={index}
              className="
                relative group w-full
                min-h-[100px] sm:min-h-[100px]
                rounded-xl overflow-hidden
                bg-gray-800 shadow-md
                cursor-pointer
                transition-all duration-300
                hover:bg-green-500
              "
            >
              {/* Default Content */}
              <div
                className="
                  absolute inset-0
                  flex flex-col items-center justify-center
                  gap-2
                  px-2 py-3 sm:px-3 sm:py-4
                  text-center
                  transition-opacity duration-300
                  group-hover:opacity-0
                "
              >
                <img
                  className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
                  src={`https://get-licensed.co.uk/images/${feature.img}`}
                  alt={feature.title}
                  loading="lazy"
                />
                <h3 className="text-sm sm:text-base font-semibold leading-tight text-white break-words">
                  {feature.title}
                </h3>
              </div>

              {/* Hover Content */}
              <div
                className="
                  absolute inset-0
                  flex items-center justify-center
                  px-3 py-3
                  bg-green-500 text-black
                  text-center
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-300
                "
              >
                <p className="text-xs sm:text-sm font-semibold leading-snug break-words">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center pt-2">
          <button
            onClick={handleSelectChange}
            className="group flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-7 py-3 rounded-lg text-base font-semibold transition-all duration-300 transform hover:translate-x-1 cursor-pointer"
          >
            Start Learning
            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;