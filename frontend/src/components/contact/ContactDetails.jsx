import React from "react";
import { BiWorld } from "react-icons/bi";
import { HiChatBubbleLeftRight } from "react-icons/hi2";
import { IoCall } from "react-icons/io5";

const contactDetails = [
  {
    icon: HiChatBubbleLeftRight,
    heading: "Chat on us",
    description: "Our friendly team is here to help.",
    details: "info@studynex.com",
  },
  {
    icon: BiWorld,
    heading: "Visit us",
    description: "Come and say hello at our office HQ.",
    details:
      "Akshya Nagar 1st Block 1st Cross, Rammurthy Nagar, Bangalore-560016",
  },
  {
    icon: IoCall,
    heading: "Call us",
    description: "Mon - Fri from 8am to 5pm",
    details: "+91 12345 67890",
  },
];

const ContactDetails = () => {
  return (
    <div className="flex flex-col gap-6 px-3  sm:px-6">
      {contactDetails.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={index}
            className="flex flex-col gap-2 p-5 rounded-xl bg-gray-800 hover:bg-gray-700 transition-all shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-500 text-white rounded-full">
                <Icon size={22} />
              </div>
              <h2 className="text-lg font-semibold text-white">{item.heading}</h2>
            </div>
            <p className="text-gray-300 text-sm">{item.description}</p>
            <p className="text-gray-100 font-medium text-sm">{item.details}</p>
          </div>
        );
      })}
    </div>
  );
};

export default ContactDetails;
