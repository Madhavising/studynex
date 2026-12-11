import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const licence = [
  {
    title: "Door Supervisor Licence",
    image: "/assets/sia-license-1.png",
    path: "/licence/door-supervisor",
  },
  {
    title: "Security Guarding",
    image: "/assets/sia-license-2.png",
    path: "/licence/security-guard",
  },
  {
    title: "CCTV",
    image: "/assets/sia-license-3.png",
    path: "/licence/first-aid",
  },
];

const LicenceSection = ({ scrollRef }) => {
  const navigate = useNavigate(); // Hook for navigation

  const handleBookNow = (path) => {
    navigate(path);
  };

  return (
    <section ref={scrollRef} className="py-8">
      <div className="container mx-auto px-6 md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-white text-4xl font-extrabold mb-10 text-center uppercase tracking-wide"
        >
          Explore licence
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 gap-8">
          {licence.map((licence, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="relative  rounded-xl overflow-hidden shadow-lg"
            >
              <img
                src={licence.image}
                alt={licence.title}
                className="w-full h-96 sm:h-72 md:h-96  object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-end p-6 transition-all">
                <motion.h3
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="text-white text-2xl font-bold mb-4"
                >
                  {licence.title}
                </motion.h3>
                {/* <div className="flex justify-between gap-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className=" z-10 bg-green-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-green-600 transition-all"
                    onClick={() => handleBookNow(licence.path)}
                  >
                    Book Now
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1, color: "#34D399" }}
                    whileTap={{ scale: 0.9 }}
                    className="text-white text-base font-semibold flex items-center gap-2 transition-all"
                  >
                    View Details{" "}
                    <span className="text-2xl font-extrabold">➝</span>
                  </motion.button>
                </div> */}
              </div>
              <motion.div
                initial={{ width: 0, height: 0 }}
                animate={{ width: "100%", height: "100%" }}
                transition={{ duration: 0.5 }}
                className="absolute top-0 left-0 w-full h-full border-green-500 border-t-4 border-l-4"
              ></motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LicenceSection;
