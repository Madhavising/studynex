import React from "react";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const HowToGetCertified = () => {
  return (
    <section className="w-full bg-gray-100 py-16 px-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative px-6 py-12 bg-gray-800 rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Image Section */}
          <div className="flex justify-center items-center">
            <motion.img
              className="w-full max-w-sm h-auto object-contain"
              src="/assets/licensed.png"
              alt="Certification Badge"
              loading="lazy"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            />
          </div>

          {/* Text Section */}
          <div className="text-center md:text-left">
            <motion.h1
              className="text-white text-3xl md:text-5xl font-bold"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Achieve Your Certification
            </motion.h1>
            <motion.p
              className="text-gray-300 mt-4 text-lg md:text-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Get certified and boost your IT career with our step-by-step
              guidance.
            </motion.p>
            <motion.ul className="text-gray-400 text-base md:text-xl mt-6 space-y-3">
              {[
                "Expert Guidance",
                "Comprehensive Resources",
                "Recognized Credentials",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-center justify-center md:justify-start space-x-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <FaCheckCircle className="text-green-400" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>
            <motion.div
              className="mt-6 flex justify-center md:justify-start"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link
                to="/courses"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition font-semibold"
              >
                Start Now
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToGetCertified;
