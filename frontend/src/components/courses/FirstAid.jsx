import React from "react";
import { Star, StarHalf } from "lucide-react";
import TrustpilotLogo from "/assets/trustpilot.png";
import GoogleLogo from "/assets/google.png";
import FirstAidImage from "/assets/first_aid.png";
import ThreeSteps from "./ThreeSteps";
import PopularLinks from "./PopularLinks";
import HiringTraining from "./HiringTraining";
import HiringTrainingSolutions from "./HiringTrainingSolutions";
import CourseCard from "./CourseCard";
import EnrollButton from "./EnrollButton";
import useCourse from "../../hooks/useCourse";

const FirstAid = () => {

  const { course, error } = useCourse("first-aid");

  return (
    <>
      <section className="flex flex-col md:flex-row items-center justify-between bg-gray-50  px-6 md:px-24 py-16 lg:py-24 relative">
        {/* Left Content */}
        <div className="text-center mt-10 md:text-left md:w-1/2 space-y-6 max-w-2xl">
          <h2 className="text-3xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            BECOME A
          </h2>
          <h1 className="text-4xl md:text-5xl font-extrabold text-green-700 mt-2">
            FIRST AIDER
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mt-4 leading-relaxed">
            Gain life-saving skills and create a safer work environment. <br />
            Our training equips individuals with essential first-aid knowledge.
          </p>
       {course && (
  <p className="text-lg md:text-xl text-gray-800 font-semibold">
    {course.duration} · from £{Number(course.price).toFixed(2)} incl. VAT
  </p>
)}
{error && <p className="text-red-600 text-sm">{error}</p>}

<EnrollButton
  courseId={course?._id}
  className="px-8 lg:px-10 py-4 lg:py-6 bg-green-600 text-white text-lg lg:text-2xl font-semibold rounded-lg shadow-md hover:bg-green-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
/>

          {/* Reviews Section */}
          <div className="flex flex-col sm:flex-row items-center gap-8 mt-6">
            {/* Trustpilot Reviews */}
            <div className="flex flex-col items-center gap-3 px-4 py-2">
              <div className="flex items-center gap-2">
                <img
                  src={TrustpilotLogo}
                  alt="Trustpilot"
                  className="h-6 lg:h-8"
                />
                <h3 className="text-lg lg:text-2xl font-semibold text-gray-900">
                  Trustpilot
                </h3>
              </div>
              <div className="flex items-center gap-0 text-green-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    lg:size={22}
                    fill="currentColor"
                    stroke="none"
                  />
                ))}
              </div>
              <a href="#" className="text-black underline text-sm">
                Based on 30,789 reviews
              </a>
            </div>

            {/* Google Reviews */}
            <div className="flex flex-col items-center gap-3 px-4 py-2">
              <div className="flex items-center gap-2">
                <img
                  src={GoogleLogo}
                  alt="Google Reviews"
                  className="h-6 lg:h-8"
                />
                <h3 className="text-lg lg:text-2xl font-semibold text-gray-900">
                  Google Reviews
                </h3>
              </div>
              <div className="flex items-center gap-0 text-yellow-500">
                {[...Array(4)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    lg:size={22}
                    fill="currentColor"
                    stroke="none"
                  />
                ))}
                <StarHalf
                  size={18}
                  lg:size={22}
                  fill="currentColor"
                  stroke="none"
                />
              </div>
              <a href="#" className="text-black underline text-sm">
                Read our 8,561 reviews
              </a>
            </div>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="lg:w-1/2 flex justify-center items-start relative mt-10 lg:mt-0">
          <div className="absolute animate-move-circle top-[-50px] lg:top-[-80px] right-[-20px] lg:right-[-50px] w-[200px] lg:w-[300px] h-[200px] lg:h-[300px] bg-yellow-400 rounded-full opacity-60 z-0"></div>

          <div className="relative z-10 w-full max-w-[350px] lg:max-w-[500px]">
            <div className="rounded-lg overflow-hidden shadow-lg transform transition-all hover:scale-105 duration-300 ease-in-out">
              <img
                src={FirstAidImage}
                alt="First Aid Training"
                className="w-full h-full object-cover rounded-lg shadow-xl"
              />
              {/* <div className="absolute bottom-[-100px] md:right-[-40px] md:w-[480px] w-full flex justify-center md:justify-end">
                <CourseCard
                  title="First Aid at Work"
                  duration="6 days"
                  price="£229.99"
                  earningPotential="Up to £23 per hour"
                  requirement="SIA First Aid at Work Licence"
                  age="18+ years"
                  link="/courses/checkout"
                />
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Other Components */}
      <HiringTrainingSolutions />
      <ThreeSteps />
      <PopularLinks />
      <HiringTraining />
    </>
  );
};

export default FirstAid;
