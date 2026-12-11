import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ onLoginClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isAdmin = user?.role === "admin";
  const isAdminArea = location.pathname.startsWith("/admin");

  const dashboardPath = isAdmin ? "/admin" : "/dashboard";

  const navLinks = [
    { name: "Courses", path: "/courses" },
    { name: "Interview Prep", path: "/interview-preparation" },
    { name: "Resources", path: "/resources" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
  ];

  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  // Lock background scrolling
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close menu using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const isActive = (path) =>
    location.pathname === path ||
    (path !== "/" && location.pathname.startsWith(path + "/"));

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          hasScrolled
            ? "bg-black/95 backdrop-blur-xl border-b border-white/10 shadow-lg"
            : "bg-black border-b border-white/5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-2">
          <div className="h-[64px] sm:h-[68px] lg:h-[76px] flex items-center justify-between">
            {/* LOGO */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center gap-2 sm:gap-2.5 shrink-0"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
              </div>

              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                Study<span className="text-green-400">Nex</span>
              </span>
            </Link>

            {/* DESKTOP NAVIGATION */}
            {!isAdminArea && (
              <div className="hidden lg:flex items-center gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-3 xl:px-4 py-2.5 text-sm font-medium rounded-lg transition-all ${
                      isActive(link.path)
                        ? "text-green-400 bg-green-500/10"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.name}

                    {isActive(link.path) && (
                      <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-green-400" />
                    )}
                  </Link>
                ))}
              </div>
            )}

            {/* DESKTOP AUTH */}
            <div className="hidden lg:flex items-center gap-3">
              {user ? (
                <>
                  <Link
                    to={dashboardPath}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-gray-200 text-sm font-semibold hover:bg-white/10 transition-all"
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-semibold hover:bg-red-500 hover:text-white transition-all"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={onLoginClick}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-green-500 text-black text-sm font-bold hover:bg-green-400 transition-all"
                >
                  <User size={17} />
                  Login
                  <ChevronRight size={16} />
                </button>
              )}
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 shrink-0 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white active:bg-white/10 transition-all"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE BACKDROP */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* MOBILE DRAWER */}
      <div
        id="mobile-navigation"
        aria-hidden={!isOpen}
        className={`fixed top-[64px] sm:top-[68px] right-0 bottom-0 z-40
          w-[min(88%,360px)] bg-[#090d0b]
          border-l border-white/10
          lg:hidden overflow-y-auto overscroll-contain
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="min-h-full flex flex-col px-4 sm:px-5 py-5">
          {/* MOBILE HEADER */}
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <div>
              <p className="text-[11px] text-gray-500 uppercase tracking-[0.18em]">
                Welcome to
              </p>

              <h3 className="text-lg font-bold text-white mt-1">
                Study<span className="text-green-400">Nex</span>
              </h3>
            </div>

            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
              <BookOpen className="text-green-400" size={21} />
            </div>
          </div>

          {/* MOBILE NAVIGATION */}
          {!isAdminArea && (
            <div className="py-6">
              <p className="text-[11px] text-gray-500 uppercase tracking-[0.16em] font-semibold mb-3 px-2">
                Explore
              </p>

              <div className="space-y-1.5">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={closeMenu}
                    tabIndex={isOpen ? 0 : -1}
                    className={`flex items-center justify-between min-h-[50px] px-4 rounded-xl text-[14px] sm:text-[15px] font-medium transition-all ${
                      isActive(link.path)
                        ? "bg-green-500/10 text-green-400 border border-green-500/20"
                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>

                    <ChevronRight
                      size={17}
                      className={
                        isActive(link.path) ? "text-green-400" : "text-gray-500"
                      }
                    />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* MOBILE AUTH */}
          <div className="pt-5 border-t border-white/10 space-y-3">
            {user ? (
              <>
                <Link
                  to={dashboardPath}
                  onClick={closeMenu}
                  tabIndex={isOpen ? 0 : -1}
                  className="flex items-center justify-center gap-2 w-full min-h-[50px] rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all"
                >
                  <LayoutDashboard size={18} />
                  Go to Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 w-full min-h-[50px] rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-semibold text-sm hover:bg-red-500 hover:text-white transition-all"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  closeMenu();
                  onLoginClick?.();
                }}
                className="flex items-center justify-center gap-2 w-full min-h-[50px] rounded-xl bg-green-500 text-black font-bold text-sm hover:bg-green-400 active:scale-[0.98] transition-all"
              >
                <User size={18} />
                Login to StudyNex
                <ChevronRight size={17} />
              </button>
            )}
          </div>

          {/* FOOTER */}
          <div className="mt-auto pt-8 pb-4">
            <div className="border-t border-white/5 pt-5">
              <p className="text-xs text-gray-600 text-center tracking-wide">
                Learn. Practice. Grow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
