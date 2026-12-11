import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  const courseLinks = [
    "Full Stack Development",
    "Data Science & AI",
    "Cloud Computing",
    "Cybersecurity",
  ];

  const resourceLinks = [
    "Privacy Policy",
    "Terms of Service",
    "Help Center",
    "Career Support",
  ];

  const linkClass =
    "inline-block py-1 text-gray-400 hover:text-green-400 transition-colors duration-200";

  return (
    <footer className="bg-black text-white border-t border-white/10 w-full">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-2 pt-10 sm:pt-14 pb-6">
        {/* FOOTER GRID */}
        <div
          className="
          grid grid-cols-2
          gap-x-5 gap-y-9
          sm:gap-x-8 sm:gap-y-10
          lg:grid-cols-5 lg:gap-10
          text-sm
        "
        >
          {/* ABOUT */}
          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-lg sm:text-xl font-bold mb-3">
              Study<span className="text-green-400">Nex</span>
            </h2>

            <p className="text-gray-400 text-[13px] sm:text-sm leading-relaxed max-w-sm">
              A coding-first learning platform helping modern developers learn
              new technologies, build real-world projects, and prepare for
              successful careers.
            </p>
          </div>

          {/* POPULAR COURSES */}
          <div>
            <h3 className="text-sm sm:text-base font-semibold mb-3 sm:mb-4">
              Popular Courses
            </h3>

            <ul className="space-y-2">
              {courseLinks.map((item) => (
                <li key={item}>
                  <a href="/courses" className={linkClass}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* STUDENT RESOURCES */}
          <div>
            <h3 className="text-sm sm:text-base font-semibold mb-3 sm:mb-4">
              Student Resources
            </h3>

            <ul className="space-y-2">
              {resourceLinks.map((item) => (
                <li key={item}>
                  <a href="/resources" className={linkClass}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-sm sm:text-base font-semibold mb-3 sm:mb-4">
              Stay Updated
            </h3>

            <p className="text-gray-400 text-[13px] sm:text-sm leading-relaxed mb-4 max-w-sm">
              Subscribe for course updates, learning resources, and career tips.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-2"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="
                  w-full min-w-0
                  px-3 py-3
                  rounded-lg
                  bg-gray-900
                  border border-gray-700
                  text-white text-sm
                  placeholder:text-gray-500
                  outline-none
                  focus:border-green-500
                  transition-colors
                "
              />

              <button
                type="submit"
                className="
                  w-full
                  px-4 py-3
                  rounded-lg
                  bg-green-500
                  hover:bg-green-400
                  active:scale-[0.98]
                  text-black text-sm font-bold
                  transition-all duration-200
                "
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* CONTACT & SOCIAL */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1">
            <h3 className="text-sm sm:text-base font-semibold mb-3 sm:mb-4">
              Connect with Us
            </h3>

            <p className="text-gray-400 text-sm mb-2">Call Us</p>

            <a
              href="tel:0000000000"
              className="text-white hover:text-green-400 transition-colors font-medium"
            >
              0000 000 00XX
            </a>

            {/* SOCIAL ICONS */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-900 border border-white/10 text-gray-300 hover:text-white hover:bg-blue-600 transition-all"
              >
                <FaFacebookF size={15} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-900 border border-white/10 text-gray-300 hover:text-white hover:bg-blue-700 transition-all"
              >
                <FaLinkedinIn size={16} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-900 border border-white/10 text-gray-300 hover:text-white hover:bg-pink-600 transition-all"
              >
                <FaInstagram size={16} />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-900 border border-white/10 text-gray-300 hover:text-white hover:bg-red-600 transition-all"
              >
                <FaYoutube size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div
          className="
          mt-10 sm:mt-12
          pt-5
          border-t border-white/10
          flex flex-col
          items-center justify-center
          gap-3
          text-center
        "
        >
          <p className="text-gray-500 text-xs sm:text-sm">
            © {new Date().getFullYear()} StudyNex. All rights reserved.
          </p>

          <p className="text-gray-600 text-xs">Learn. Practice. Grow.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
