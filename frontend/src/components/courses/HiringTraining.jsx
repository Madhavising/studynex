import { Star, Briefcase, Award, BookOpen, Users } from "lucide-react";
import { motion } from "framer-motion";
import React from "react";

const features = [
  {
    icon: <BookOpen size={22} />,
    text: "Industry-aligned curriculum designed by experts",
  },
  {
    icon: <Users size={22} />,
    text: "Learn from experienced mentors & professionals",
  },
  {
    icon: <Award size={22} />,
    text: "Globally recognized certification upon completion",
  },
  {
    icon: <Briefcase size={22} />,
    text: "Career guidance & job placement support",
  },
];

const WhyStudyNex = ({ handleSelectChange }) => {
  return (
    <section className="relative py-24 bg-gradient-to-b from-gray-950 to-gray-900 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Build Skills That Matter with
            <span className="block text-green-500 mt-3">StudyNex</span>
          </h2>
          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            We help learners transform their careers through practical training,
            real-world projects, and expert mentorship.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -6 }}
              className="flex items-start gap-4 bg-gray-800/60 p-6 rounded-2xl border border-gray-700 hover:border-green-500 transition-all duration-300"
            >
              <div className="text-green-500 mt-1">{item.icon}</div>
              <p className="text-gray-200 font-medium text-lg">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Social Proof */}
        <div className="mt-16 text-center">
          <p className="text-lg font-semibold">
            Trusted by 10,000+ learners worldwide
          </p>

          <div className="flex justify-center mt-4 text-green-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={22} fill="currentColor" stroke="none" />
            ))}
          </div>

          <p className="text-sm text-gray-400 mt-2">
            4.9/5 average course rating
          </p>

          {/* CTA */}
          <button
            onClick={handleSelectChange}
            className="inline-block mt-8 bg-green-600 px-10 py-3 rounded-xl font-semibold hover:bg-green-500 transition-all duration-300 hover:scale-105"
          >
            Explore Courses →
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyStudyNex;
