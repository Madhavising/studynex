
import React from "react";

const StudyNex = () => {
  return (
    <div className="bg-black text-white py-8 sm:py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-5 md:gap-10 text-center md:text-left">

        {/* Logo Section */}
        <div className="flex items-center space-x-3 shrink-0">
          <span className="w-[3px] h-6 sm:h-7 bg-green-500"></span>
          <span className="text-2xl sm:text-3xl font-bold">
            StudyNex
          </span>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed max-w-7xl">
          StudyNex helps learners discover and book quality training courses to
          build practical skills and grow their knowledge. We focus on hands-on
          learning that prepares learners for real industry challenges and
          career growth.
        </p>

      </div>
    </div>
  );
};

export default StudyNex;
