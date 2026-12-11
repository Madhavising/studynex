import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { IoChatbubbleOutline } from "react-icons/io5";
import { FaCode } from "react-icons/fa";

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
    <section className="relative bg-gradient-to-br from-gray-900 to-black text-white py-10 sm:py-12 px-6 sm:px-6 lg:px-16 xl:px-24 overflow-hidden">
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-center">
        {/* Left Section */}
        <div className="w-full space-y-6 sm:space-y-8 animate-fade-in">
          {/* Trust Indicators */}
          <div className="flex items-center gap-4 p-3 rounded-lg backdrop-blur-sm w-fit">
            <div className="flex -space-x-3">
              {["user-1.png", "user-2.png", "user-3.png"].map((img, idx) => (
                <img
                  key={idx}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white/20 shadow-lg transition-transform hover:scale-110"
                  src={`/assets/${img}`}
                  alt={`Team member ${idx}`}
                />
              ))}
            </div>
            <p className="text-sm sm:text-base font-medium text-gray-300">
              Trusted by 400+ Enterprise Clients
            </p>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-2xl sm:text-2xl md:text-3xl xl:text-4xl font-bold leading-tight tracking-tight">
              A Coding-First EdTech Platform for
              <span className="block text-green-400 mt-2">
                Modern Developers
              </span>
            </h1>
            <p className="text-base sm:text-lg text-gray-400 max-w-xl">
              Code-first learning with practical notes, projects, and clear
              paths for developers at every level. Built for learners who grow
              by writing code.
            </p>
          </div>

          {/* Feature Grid */}

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="
        relative group w-full
        min-h-[112px] sm:min-h-[100px]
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
          px-2 py-3 sm:px-4 sm:py-5
          text-center
          transition-opacity duration-300
          group-hover:opacity-0
        "
                >
                  <img
                    className="
            w-8 h-8 sm:w-10 sm:h-10
            object-contain shrink-0
          "
                    src={`https://get-licensed.co.uk/images/${feature.img}`}
                    alt={feature.title}
                    loading="lazy"
                  />

                  <h3
                    className="
            text-sm sm:text-base md:text-lg
            font-semibold leading-tight
            text-white
            break-words
          "
                  >
                    {feature.title}
                  </h3>
                </div>

                {/* Hover Content */}
                <div
                  className="
          absolute inset-0
          flex items-center justify-center
          px-3 py-3 sm:px-5 sm:py-4
          bg-green-500 text-black
          text-center
          opacity-0 group-hover:opacity-100
          transition-opacity duration-300
        "
                >
                  <p
                    className="
            text-xs sm:text-sm md:text-base
            font-semibold leading-snug
            break-words
          "
                  >
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={handleSelectChange}
              className="group flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-base font-semibold transition-all duration-300 transform hover:translate-x-1"
            >
              Start Learning
              <FaArrowRight className="transition-transform group-hover:translate-x-1" />
            </button>
            {/* <button className="flex items-center justify-center gap-2 bg-transparent border border-gray-600 hover:border-green-500 text-white px-6 py-3 rounded-lg text-base font-semibold transition-all duration-300">
              <IoChatbubbleOutline className="text-green-400" />
              Explore Dev Paths
            </button> */}
          </div>
        </div>

        {/* Right Section */}

        {/* RIGHT SECTION - CLEAN EDUCATION HERO */}
        <div className="w-full flex justify-center lg:justify-end mt-4 lg:mt-0">
          <div className="relative w-full max-w-[520px]">
            {/* Main Image */}
            <div className="relative w-[85%] ml-auto">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-500 rounded-full opacity-10 blur-2xl" />

              <img
                src="/assets/home3.jpeg"
                alt="Students learning and building projects"
                className="w-full aspect-[4/3] object-cover rounded-2xl shadow-xl"
              />
            </div>

            {/* Supporting Images */}
            <div className="relative -mt-16 sm:-mt-20 w-[75%] grid grid-cols-2 gap-3">
              <img
                src="/assets/home1.jpeg"
                alt="Collaborative learning"
                className="w-full aspect-square object-cover rounded-md  shadow-xl"
              />

              <img
                src="/assets/home2.jpeg"
                alt="Practical coding session"
                className="w-full aspect-square object-cover rounded-md shadow-xl mt-8"
              />
            </div>

            {/* Simple Learning Card */}
            <div className="relative sm:absolute sm:right-0 sm:bottom-3 mt-4 sm:mt-0 sm:translate-x-2 bg-white rounded-xl p-4 shadow-xl max-w-[230px]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <FaCode className="text-green-600 text-lg" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Learn. Practice. Grow.
                  </p>
                  <p className="text-xs text-gray-500">
                    Your developer journey starts here.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
