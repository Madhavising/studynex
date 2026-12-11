import {
  FaFacebook,
  FaXTwitter,
  FaYoutube,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa6";

export default function ContactBanner() {
  return (
    <div className=" w-full bg-white py-5 px-6 md:px-32 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
      {/* Help Section */}
      <div className="text-center md:text-left mt-3 md:mt-0">
        <h2 className="text-xl font-bold text-black">Do you need help?</h2>
        <div className="text-green-600 flex gap-4 mt-2">
          <a href="#" className="hover:underline">
            Chat with us
          </a>
          <a href="#" className="hover:underline">
            Help Center
          </a>
          <a href="#" className="hover:underline">
            Email us
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 mt-3 text-black text-2xl justify-center md:justify-start">
          <a href="#" className="hover:text-green-600">
            <FaFacebook />
          </a>
          <a href="#" className="hover:text-green-600">
            <FaXTwitter />
          </a>
          <a href="#" className="hover:text-green-600">
            <FaYoutube />
          </a>
          <a href="#" className="hover:text-green-600">
            <FaInstagram />
          </a>
          <a href="#" className="hover:text-green-600">
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* Certifications */}
      <div className="flex flex-wrap justify-center md:justify-end gap-10">
        <img src="/assets/ukas.svg" alt="ISO 9001" className="w-30 h-20" />
        <img
          src="/assets/GDPR_badge.svg"
          alt="GDPR Compliant"
          className="w-30 h-20"
        />
        <img
          src="/assets/cyber-essentials.svg"
          alt="Cyber Essentials"
          className="w-30 h-20"
        />
        <img
          src="/assets/cse.jpeg"
          alt="Customer Service Excellence"
          className="w-30 h-20"
        />
        <img
          src="/assets/armed-forces-covenant.svg"
          alt="Armed Forces Covenant"
          className="w-30 h-20"
        />
      </div>
    </div>
  );
}
