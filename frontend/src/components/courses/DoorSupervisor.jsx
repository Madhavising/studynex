import React from "react";
import { Star, StarHalf } from "lucide-react";
import TrustpilotLogo from "/assets/trustpilot.png";
import GoogleLogo from "/assets/google.png";
import DoorSupervisorImage from "/assets/c_Door_Supervisor.png";
import ThreeSteps from "./ThreeSteps";
import PopularLinks from "./PopularLinks";
import HiringTraining from "./HiringTraining";
import HiringTrainingSolutions from "./HiringTrainingSolutions";
import { useNavigate } from "react-router-dom";
import CourseDetails from "./CourseDetails";
import CourseCard from "./CourseCard";
import EnrollButton from "./EnrollButton";
import useCourse from "../../hooks/useCourse";

// import CourseCard from "./CourseCard";

const DoorSupervisor = () => {
  const navigate = useNavigate();

  const handleEnrollBtn = () => {
    navigate("/courses/checkout"); // Update with the correct route
  };
  return (
    <>
      <section className="flex flex-col md:flex-row items-center justify-between bg-gray-50 min-h-screen px-6 md:px-24 py-16 lg:py-24 relative">
        {/* Left Content */}
        <div className="text-center mt-10 md:text-left md:w-1/2 space-y-6 max-w-2xl">
          <h2 className="text-3xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            OWN YOUR FUTURE
          </h2>
          <h1 className="text-4xl md:text-5xl font-extrabold text-green-700 mt-2">
            DOOR SUPERVISOR
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mt-4 leading-relaxed">
            Learn vital skills to manage security and protect public safety.
            <br />
            Our Door Supervisor Course gives you practical knowledge and
            hands-on training to handle real-world situations in high-pressure
            environments.
          </p>
          <button
            onClick={handleEnrollBtn}
            className="px-8 py-4 bg-green-600 text-white text-xl font-semibold rounded-lg shadow-md hover:bg-green-700 transition"
          >
            Enroll Now
          </button>

          {/* Key Benefits */}
          <div className="mt-10 space-y-4 text-left text-lg text-gray-700">
            {[
              "Gain certification recognized by industry leaders.",
              "Learn emergency response techniques, conflict resolution, and crowd management.",
              "Access real-world training with experienced professionals.",
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="text-green-600 text-2xl">✔</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-8 mt-12">
            {/* Trustpilot Reviews */}
            <div className="flex flex-col items-center gap-3 px-4 py-2">
              <div className="flex items-center gap-1">
                <img src={TrustpilotLogo} alt="Trustpilot" className="h-8" />
                <h3 className="text-2xl font-semibold text-gray-900">
                  Trustpilot
                </h3>
              </div>
              <div className="flex items-center gap-0 text-green-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={22} fill="currentColor" stroke="none" />
                ))}
              </div>
              <a href="#" className="text-black underline text-sm">
                Based on 30,789 reviews
              </a>
            </div>

            {/* Google Reviews */}
            <div className="flex flex-col items-center gap-3 px-4 py-2 w-[280px]">
              <div className="flex items-center gap-1">
                <img src={GoogleLogo} alt="Google Reviews" className="h-8" />
                <h3 className="text-2xl font-semibold text-gray-900">
                  Google Reviews
                </h3>
              </div>
              <div className="flex items-center gap-0 text-yellow-500">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} size={22} fill="currentColor" stroke="none" />
                ))}
                <StarHalf size={22} fill="currentColor" stroke="none" />
              </div>
              <a href="#" className="text-black underline text-sm">
                Read our 8,561 reviews
              </a>
            </div>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="md:w-1/2 flex justify-center relative mt-10 md:mt-0">
          <div className="absolute top-[-40px] right-[-30px] w-[250px] h-[250px] bg-yellow-400 rounded-full opacity-60 hidden md:block"></div>
          <img
            src={DoorSupervisorImage}
            alt="Door Supervisor Training"
            className="w-full max-w-sm md:max-w-lg rounded-lg shadow-xl transform transition-all hover:scale-105 duration-300"
          />
          {/* CourseCard Positioned at Bottom-Right */}
          {/* CourseCard Positioned Responsively */}
          <div className="absolute bottom-[-100px] md:right-[-40px] md:w-[480px] w-full flex justify-center md:justify-end">
            <CourseCard
              title="Door Supervisor Training"
              duration="6 days"
              price="£229.99"
              earningPotential="Up to £23 per hour"
              requirement="SIA Door Supervisor Licence"
              age="18+ years"
              link="/courses/checkout"
            />
          </div>
        </div>
      </section>

      <CourseDetails />

      {/* Other Components */}
      {/* <HiringTrainingSolutions /> */}
      <ThreeSteps />
      {/* <PopularLinks /> */}
      <HiringTraining />
    </>
  );
};

export default DoorSupervisor;
