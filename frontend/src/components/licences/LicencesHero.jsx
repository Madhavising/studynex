import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { IoChatbubbleOutline } from "react-icons/io5";
import TrustpilotLogo from "/assets/trustpilot.png";
import GoogleLogo from "/assets/google.png";
import { Star, StarHalf } from "lucide-react";

const LicencesHero = ({ handleSelectChange }) => {
  return (
    <section className="min-h-screen flex flex-col lg:flex-row items-center bg-gradient-to-br from-gray-900 to-black text-white py-12 px-4 sm:px-6 lg:px-12 xl:px-24 overflow-hidden">
      {/* Left Section */}
      <div className="w-full lg:w-1/2 mt-10 space-y-8 animate-fade-in">
        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-5xl font-bold leading-tight tracking-tight">
            HOW TO GET AN
            <span className="block text-green-400 mt-2">SIA LICENCE</span>
          </h1>
          <p className="text-base sm:text-lg font-bold text-white max-w-xl">
            It is a legal requirement to get an SIA licence to work in the
            private security industry. Learn how you can apply for your licence
            and work legally as a Door Supervisor, CCTV Operator, Security Guard
            or Close Protection Officer.
          </p>
        </div>

        {/* Feature Grid */}

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button  onClick={handleSelectChange} className="group flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-base font-semibold transition-all duration-300 transform hover:translate-x-1">
            Find the Right Licence for You
            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </button>
          <button
           
            className="flex items-center justify-center gap-2 bg-transparent border border-gray-600 hover:border-green-500 text-white px-6 py-3 rounded-lg text-base font-semibold transition-all duration-300"
          >
            <IoChatbubbleOutline className="text-green-400" />
            Schedule Consultation
          </button>
        </div>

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
              <h3 className="text-lg lg:text-2xl font-semibold text-white">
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
            <a href="#" className="text-white underline text-sm">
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
              <h3 className="text-lg lg:text-2xl font-semibold text-white">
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
            <a href="#" className="text-white underline text-sm">
              Read our 8,561 reviews
            </a>
          </div>
        </div>
      </div>

      {/* Right Section - Image */}
      <div className="w-full lg:w-1/2 mt-12 lg:mt-0 lg:pl-12">
        <div className="relative z-10 w-full max-w-[350px] lg:max-w-[500px]">
          <div className="rounded-lg overflow-hidden shadow-lg transform transition-all hover:scale-105 duration-300 ease-in-out">
            <img
              src="/assets/licencehero-img.png"
              alt="Digital Technology"
              className="w-full  object-cover animate-fade-in"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LicencesHero;
