import React from "react";

const HiringTrainingSolutions = () => {
  return (
    <section className="bg-black py-10 w-full">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center">
          {/* First Card */}
          <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col  items-center text-center py-6 px-5">
            <h5 className="text-white text-start text-4xl  font-bold">
              Health and Safety Training That Makes a Difference
            </h5>
          </div>
          
          {/* Second Card */}
          <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col items-center text-center py-6 px-5 border-l border-gray-700">
            <p className="text-white text-2xl font-extrabold">2,300</p>
            <h5 className="text-white text-xl font-bold">Success Stories</h5>
          </div>
          
          {/* Third Card */}
          <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col items-center text-center py-6 px-5 border-l border-gray-700">
            <p className="text-white text-2xl font-bold">300+</p>
            <h5 className="text-white text-xl font-bold">Expert Instructor</h5>
          </div>
          
          {/* Fourth Card */}
          <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col items-center text-center py-6 px-5 border-l border-gray-700">
            <p className="text-white text-2xl font-bold">1,000+</p>
            <h5 className="text-white text-xl font-bold">Active Attendants</h5>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HiringTrainingSolutions;
