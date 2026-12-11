
import React, { useState } from "react";
import { FaStar, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      text: "I knew basic HTML and CSS, but felt stuck. After Studynex, ",
      highlight: "I can build complete React projects with confidence.",
      text2: " The learning paths are clear and practical. ",
      highlight2: "Every lesson focuses on real development skills.",
      review:
        "Perfect for developers who want to move beyond tutorials and actually build things.",
    },
    {
      text: "As a self-taught learner, I was overwhelmed with content online. With Studynex, ",
      highlight: "I finally found structured notes and meaningful practice.",
      text2: " It saved me months of confusion. ",
      highlight2: "The code-first approach really works.",
      review:
        "Clean notes, real examples, and projects that feel industry-ready.",
    },
    {
      text: "I was preparing for frontend interviews and needed focused revision. Studynex helped me ",
      highlight:
        "strengthen my JavaScript fundamentals and problem-solving skills.",
      text2: " I now feel confident facing technical interviews. ",
      highlight2: "Exactly what modern developers need.",
      review:
        "Great balance of explanations, code snippets, and interview-focused practice.",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div
      className="bg-gray-100 py-10 px-6 sm:px-10 md:px-16 lg:px-24
      text-center flex flex-col items-center justify-center
      space-y-4 sm:space-y-6 w-full min-h-[420px]"
    >
      {/* Testimonial Text */}
      <p className="text-base sm:text-lg md:text-xl lg:text-2xl
        text-gray-700 max-w-3xl leading-relaxed">
        {testimonials[currentIndex].text}

        <span className="bg-yellow-300 px-1 font-semibold">
          {testimonials[currentIndex].highlight}
        </span>

        {testimonials[currentIndex].text2}

        {testimonials[currentIndex].highlight2 && (
          <span className="bg-yellow-300 px-1 font-semibold ml-1">
            {testimonials[currentIndex].highlight2}
          </span>
        )}
      </p>

      {/* Review */}
      {testimonials[currentIndex].review && (
        <p className="text-gray-600 max-w-xl text-sm sm:text-base leading-relaxed">
          {testimonials[currentIndex].review}
        </p>
      )}

      {/* Rating - Fixed */}
      <div className="text-gray-700 flex items-center justify-center space-x-2 text-sm">
        <span>4.9</span>

        <div className="flex items-center text-yellow-500">
          {[...Array(5)].map((_, index) => (
            <FaStar key={index} />
          ))}
        </div>

        <span className="hidden sm:inline">8,500+ reviews</span>
      </div>

      {/* Navigation */}
      <div className="flex space-x-4 mt-2">
        <button
          onClick={prevTestimonial}
          className="p-3 rounded-full bg-white shadow hover:bg-gray-200"
          aria-label="Previous testimonial"
        >
          <FaArrowLeft className="text-gray-600" />
        </button>

        <button
          onClick={nextTestimonial}
          className="p-3 rounded-full bg-white shadow hover:bg-gray-200"
          aria-label="Next testimonial"
        >
          <FaArrowRight className="text-gray-600" />
        </button>
      </div>

      {/* CTA */}
      <button
        className="mt-4 px-6 py-2.5 bg-green-600 text-white
        rounded-full shadow hover:bg-green-700 text-sm sm:text-base"
      >
        Start Coding
      </button>
    </div>
  );
};

export default Testimonial;
