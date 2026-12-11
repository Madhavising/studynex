// CourseCard.js
import React from "react";

const CourseCard = ({
  title,
  duration,
  price,
  earningPotential,
  requirement,
  age,
  link,
}) => {
  return (
    <div className="max-w-sm bg-white shadow-lg rounded-lg overflow-hidden m-4">
      <div className="p-6">
        <p className="text-xs uppercase font-bold text-gray-800">Course Name</p>
        <h2 className="text-lg font-bold text-blue-600">{title}</h2>

        <div className="flex justify-between items-start mt-4">
          <div className="me-3">
            <p className="text-xs uppercase font-bold text-gray-800">Duration</p>
            <p className="text-gray-700">{duration}</p>
          </div>
          <div className="me-3">
            <p className="text-xs uppercase font-bold text-gray-800">From</p>
            <p className="text-gray-700">
              {price} <span className="text-sm font-medium">Incl. VAT</span>
            </p>
          </div>
          <div>
            <p className="text-xs uppercase font-bold text-gray-800">Earning Potential</p>
            <p className="text-gray-700">{earningPotential}</p>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs uppercase font-bold text-gray-800">
            Mandatory Requirement For
          </p>
          <p className="text-gray-700">{requirement}</p>
        </div>

        <div className="mt-4">
          <p className="text-xs uppercase font-bold text-gray-800">Age Requirement</p>
          <p className="text-gray-700">{age}</p>
        </div>
      </div>

      <div className="bg-gray-100 p-4 text-center">
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="btn bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
        >
          Book Now
        </a>
      </div>
    </div>
  );
};

export default CourseCard;
