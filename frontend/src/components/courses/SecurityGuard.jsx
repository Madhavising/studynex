import React from "react";
import { useNavigate } from "react-router-dom";
import { Star } from "lucide-react";
import TrustpilotLogo from "/assets/trustpilot.png";
import GoogleLogo from "/assets/google.png";
import SecurityGuardImage from "/assets/c_security.webp"; // make sure this image exists
import CourseDetails from "./CourseDetails";
import ThreeSteps from "./ThreeSteps";
import HiringTraining from "./HiringTraining";
import CourseCard from "./CourseCard";
import EnrollButton from "./EnrollButton";
import useCourse from "../../hooks/useCourse";

const SecurityGuard = () => {
  const navigate = useNavigate();

  const handleEnrollBtn = () => {
    navigate("/courses/checkout");
  };

  return (
    <>
      <section className="flex flex-col md:flex-row items-center justify-between bg-gray-800 text-white min-h-screen px-6 md:px-24 py-16 lg:py-24 relative">
        {/* Left Content */}
        <div className="text-center md:text-left md:w-1/2 mt-10 space-y-8 max-w-2xl">
          <h2 className="text-xl md:text-5xl font-extrabold leading-tight text-white animate-fade-in-up">
            PROTECT WITH CONFIDENCE
          </h2>
          <h1 className="text-lg md:text-2xl font-extrabold text-green-400 mt-2 animate-fade-in-up delay-100">
            SECURITY GUARD TRAINING
          </h1>
          <p className="text-md md:text-lg mt-4 leading-relaxed text-gray-200 animate-fade-in-up delay-200">
            Gain the skills to become a professional Security Guard with
            hands-on training in safety, patrolling, emergency response, and
            legal duties.
          </p>
          <button
            onClick={handleEnrollBtn}
            className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white text-xl font-semibold rounded-lg shadow-lg transition transform hover:scale-105 animate-fade-in-up delay-300"
          >
            🚀 Enroll Now
          </button>

          {/* Key Benefits */}
          <div className="mt-10 space-y-6 text-left text-lg text-gray-300 animate-fade-in-up delay-400">
            {[
              "Understand your legal responsibilities and rights.",
              "Learn how to prevent and respond to incidents effectively.",
            ].map((text, i) => (
              <div
                key={i}
                className="flex items-start gap-4 group hover:translate-x-2 transition-transform"
              >
                <span className="text-green-400 text-2xl">✔</span>
                <p className="group-hover:text-white transition">{text}</p>
              </div>
            ))}
          </div>

          {/* Review Highlights */}
          <div className="flex flex-col sm:flex-row items-center gap-8 mt-12 animate-fade-in-up delay-500">
            {/* Trustpilot Reviews */}
            <div className="flex flex-col items-center gap-3 px-4 py-2 bg-white/5 rounded-xl shadow-inner">
              <div className="flex items-center gap-2">
                <img src={TrustpilotLogo} alt="Trustpilot" className="h-8" />
                <h3 className="text-2xl font-semibold text-white">
                  Trustpilot
                </h3>
              </div>
              <div className="flex items-center gap-0 text-green-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={22} fill="currentColor" stroke="none" />
                ))}
              </div>
              <a
                href="#"
                className="underline text-sm text-gray-200 hover:text-white transition"
              >
                Based on 22,104 reviews
              </a>
            </div>

            {/* Google Reviews */}
            <div className="flex flex-col items-center gap-3 px-4 py-2 w-[280px] bg-white/5 rounded-xl shadow-inner">
              <div className="flex items-center gap-2">
                <img src={GoogleLogo} alt="Google Reviews" className="h-8" />
                <h3 className="text-2xl font-semibold text-white">
                  Google Reviews
                </h3>
              </div>
              <div className="flex items-center gap-0 text-yellow-400">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} size={22} fill="currentColor" stroke="none" />
                ))}
                <Star size={22} className="opacity-50" />
              </div>
              <a
                href="#"
                className="underline text-sm text-gray-200 hover:text-white transition"
              >
                Read our 7,342 reviews
              </a>
            </div>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="md:w-1/2 flex justify-center relative mt-10 md:mt-0">
          <div className="absolute top-[-40px] left-[-30px] w-[250px] h-[250px] bg-green-300 rounded-full opacity-30 hidden md:block"></div>
          <img
            src={SecurityGuardImage}
            alt="Security Guard Training"
            className="w-full max-w-sm md:max-w-lg rounded-lg shadow-xl transform transition-all hover:scale-105 duration-300"
          />

          <div className="absolute bottom-[-100px] md:right-[-40px] md:w-[480px] w-full flex justify-center md:justify-end">
            <CourseCard
              title="Security Guard Training"
              duration="6 days"
              price="£229.99"
              earningPotential="Up to £23 per hour"
              requirement="SIA Security Guard Licence"
              age="18+ years"
              link="/courses/checkout"
            />
          </div>
        </div>
      </section>

      <CourseDetails />

      {/* Additional Sections */}
      {/* <ThreeSteps /> */}
      <HiringTraining />
    </>
  );
};

export default SecurityGuard;
