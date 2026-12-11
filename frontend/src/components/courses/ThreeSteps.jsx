import React from "react";

const ThreeSteps = () => {
  const steps = [
    {
      number: "01",
      title: "CHOOSE YOUR COURSE",
      description:
        "Explore industry-ready courses across Development, Data Science, Security, and Health & Safety.",
      linkText: "Browse Courses",
    },
    {
      number: "02",
      title: "ENROLL & LEARN",
      description:
        "Get access to expert-led training, practical modules, and real-world projects.",
      linkText: "Start Learning",
    },
    {
      number: "03",
      title: "GET CERTIFIED & GROW",
      description:
        "Earn recognised certifications and unlock better career opportunities.",
      linkText: "View Certifications",
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 uppercase tracking-wide">
            How StudyNex Works
          </h2>

          <div className="w-20 sm:w-24 h-1 bg-green-600 mx-auto mt-4"></div>

          <p className="text-sm sm:text-base text-gray-600 mt-5 sm:mt-6 max-w-2xl mx-auto leading-relaxed">
            Start your learning journey in three simple and structured steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-white p-6 sm:p-8 lg:p-10 rounded-md shadow-md hover:shadow-xl transition duration-300"
            >
              {/* Step Number */}
              <div className="absolute -top-5 sm:-top-6 left-6 sm:left-8 bg-green-600 text-white text-base sm:text-lg font-bold px-4 sm:px-5 py-2 rounded-sm shadow-md">
                {step.number}
              </div>

              <div className="pt-6">
                <h5 className="text-lg sm:text-xl font-bold text-gray-900 uppercase mb-4 leading-snug">
                  {step.title}
                </h5>

                <p className="text-sm sm:text-base text-gray-600 mb-6 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThreeSteps;
