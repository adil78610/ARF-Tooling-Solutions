import { useState, useEffect } from "react";
import { Link as ScrollLink, scroller } from "react-scroll";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// 1. Logo image import ki gayi
import companyLogo from "../assets/logo.jpeg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollLinks = [
    { name: "Home", to: "home" },
    { name: "Solutions", to: "Solutions" },
    { name: "About", to: "about" },
  ];

  const isHomePage = location.pathname === "/";

  const handleNavClick = (sectionId) => {
    if (!isHomePage) {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        scroller.scrollTo(sectionId, {
          smooth: true,
          duration: 500,
          offset: -80,
        });
      }, 100);
    }
    setIsOpen(false);
  };

  const navBg =
    scrolled || !isHomePage
      ? "bg-white/90 backdrop-blur-xl shadow-lg border-white/20"
      : "bg-transparent border-transparent";

  const textColor = scrolled || !isHomePage ? "text-gray-900" : "text-white";
  const logoBoxColor =
    scrolled || !isHomePage ? "bg-black text-white" : "bg-white text-black";
  const buttonStyle =
    scrolled || !isHomePage ? "bg-black text-white" : "bg-white text-black";

  return (
    <nav
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ease-in-out ${
        scrolled ? "py-3 px-4 md:px-10" : "py-6 px-4 md:px-10"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl flex justify-between items-center transition-all duration-500 rounded-2xl px-6 py-2.5 ${navBg}`}
      >
        {/* Logo Section */}
        <RouterLink
          to="/"
          onClick={() => setIsOpen(false)}
          className="group flex items-center gap-3"
        >
          {/* Text ki jagah image container wrapper */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className={`w-12 h-10 flex items-center justify-center rounded-xl overflow-hidden transition-colors duration-300 ${logoBoxColor}`}
          >
            <img
              src={companyLogo}
              alt="Logo"
              className="w-full h-full object-contain p-1"
            />
          </motion.div>
          <span
            className={`text-xl font-black tracking-tighter transition-colors duration-300 ${textColor}`}
          >
            TOOLING<span className="text-blue-500"> SOLUTIONS</span>
          </span>
        </RouterLink>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {scrollLinks.map((link) =>
            isHomePage ? (
              <ScrollLink
                key={link.name}
                to={link.to}
                spy={true}
                smooth={true}
                offset={-80}
                activeClass={
                  scrolled
                    ? "!text-blue-600 !bg-blue-50"
                    : "!text-white !bg-white/20"
                }
                className={`px-4 py-2 text-[11px] font-black uppercase tracking-widest cursor-pointer rounded-xl transition-all duration-300 ${
                  scrolled
                    ? "text-gray-600 hover:text-black"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.name}
              </ScrollLink>
            ) : (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.to)}
                className="px-4 py-2 text-[11px] font-black uppercase tracking-widest text-gray-600 hover:text-black rounded-xl transition-all"
              >
                {link.name}
              </button>
            ),
          )}

          <ScrollLink to="contact" smooth={true} offset={-80}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`ml-4 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 shadow-xl ${buttonStyle}`}
            >
              Contact Us
            </motion.button>
          </ScrollLink>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`lg:hidden p-2 ${scrolled || !isHomePage ? "text-black" : "text-white"}`}
        >
          <div className="w-6 flex flex-col items-end gap-1.5">
            <span
              className={`h-0.5 bg-current transition-all duration-300 ${isOpen ? "w-6 rotate-45 translate-y-2" : "w-6"}`}
            />
            <span
              className={`h-0.5 bg-current transition-all duration-300 ${isOpen ? "opacity-0" : "w-4"}`}
            />
            <span
              className={`h-0.5 bg-current transition-all duration-300 ${isOpen ? "w-6 -rotate-45 -translate-y-2" : "w-2"}`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-4 right-4 mt-2 p-6 bg-white shadow-2xl rounded-3xl flex flex-col gap-6 text-center lg:hidden border border-gray-100"
          >
            {scrollLinks.map((link) =>
              isHomePage ? (
                <ScrollLink
                  key={link.name}
                  to={link.to}
                  smooth={true}
                  offset={-80}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-black text-gray-900 uppercase tracking-tighter cursor-pointer"
                >
                  {link.name}
                </ScrollLink>
              ) : (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.to)}
                  className="text-xl font-black text-gray-900 uppercase tracking-tighter"
                >
                  {link.name}
                </button>
              ),
            )}

            <ScrollLink
              to="contact"
              smooth={true}
              offset={-80}
              onClick={() => setIsOpen(false)}
              className="bg-blue-600 text-white p-4 rounded-2xl font-black uppercase tracking-widest text-sm"
            >
              Contact Us
            </ScrollLink>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
