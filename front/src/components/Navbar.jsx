import { useState, useEffect } from "react";
import { Link as ScrollLink, scroller } from "react-scroll";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
<<<<<<< HEAD
import companyLogo from "../assets/logo.png";

const NAV_LINKS = [
    { name: "Home", to: "home", type: "scroll" },
    { name: "Products", to: "products", type: "scroll" },
    { name: "About Us", to: "/about", type: "page" },
];

const SCROLL_CONFIG = {
    smooth: true,
    duration: 500,
    offset: -50,
};

const ANIMATION_CONFIG = {
    menu: {
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -10 },
    },
    button: {
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.95 },
    },
    logo: {
        whileHover: { scale: 1.05 },
    },
};

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const isHomePage = location.pathname === "/";

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (sectionId) => {
        if (!isHomePage) {
            navigate("/");
            setTimeout(() => {
                scroller.scrollTo(sectionId, SCROLL_CONFIG);
            }, 300);
        } else {
            scroller.scrollTo(sectionId, SCROLL_CONFIG);
        }
        setIsOpen(false);
    };

    const handleContactClick = () => {
        handleNavClick("contact");
    };

    const closeMenu = () => setIsOpen(false);

    const getNavbarStyles = () => {
        const shouldUseLightTheme = isScrolled || !isHomePage;

        return {
            container: `fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
                isScrolled ? "py-3 px-4 md:px-10" : "py-6 px-4 md:px-10"
            }`,
            inner: `mx-auto max-w-7xl flex justify-between items-center transition-all duration-500 rounded-2xl px-6 py-2.5 ${
                shouldUseLightTheme
                    ? "bg-[#0C2B56]/90 backdrop-blur-xl shadow-lg border border-[#1B5299]/40"
                    : "bg-transparent border border-transparent"
            }`,
            button: "bg-gradient-to-r from-[#4885CE] to-[#1B5299] text-white shadow-lg hover:shadow-blue-500/25",
            navLink: "text-slate-300 hover:text-white font-bold",
            toggleIcon: "text-[#4885CE]",
        };
    };

    const styles = getNavbarStyles();

    return (
        <nav className={styles.container}>
            <div className={styles.inner}>
                <RouterLink
                    to="/"
                    onClick={closeMenu}
                    className="group flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#4885CE] rounded-lg"
                    aria-label="ARF Tooling Solutions - Home"
                >
                    {/* Logo Image with Metallic Silver Glow Filter */}
                    <motion.div
                        {...ANIMATION_CONFIG.logo}
                        className="h-8 w-auto flex items-center justify-center p-0"
                    >
                        <img
                            src={companyLogo}
                            alt="ARF Tooling Solutions Logo"
                            className="w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(72,133,206,0.5)]"
                        />
                    </motion.div>

                    {/* Brand Title with Orbitron Font & Logo Matching Colors */}
                    <span 
                        className="text-base sm:text-lg font-black tracking-wider uppercase flex items-center gap-1.5"
                        style={{ fontFamily: "'Orbitron', sans-serif" }}
                    >
                        {/* ARF: Logo Steel Metallic Gradient */}
                        {/*<span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-[#C5C9CE] to-[#73787F] filter drop-shadow">
                            ARF
                        </span>*/}
                        
                        {/* TOOLING SOLUTIONS: Logo Blue High-Visibility Gradient */}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] via-[#4885CE] to-[#2563EB] filter drop-shadow">
                            TOOLING SOLUTIONS
                        </span>
                    </span>
                </RouterLink>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-2">
                    {NAV_LINKS.map((link) => (
                        <NavLink
                            key={link.name}
                            link={link}
                            isHomePage={isHomePage}
                            onNavClick={handleNavClick}
                            styles={styles}
                        />
                    ))}
                    <ContactButton
                        isHomePage={isHomePage}
                        onContactClick={handleContactClick}
                        styles={styles}
                    />
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`lg:hidden p-2 focus:outline-none ${styles.toggleIcon}`}
                >
                    <div className="w-6 flex flex-col items-end gap-1.5">
                        <span className={`h-0.5 w-6 bg-current transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
                        <span className={`h-0.5 w-4 bg-current transition-all ${isOpen ? "opacity-0" : ""}`} />
                        <span className={`h-0.5 bg-current transition-all ${isOpen ? "w-6 -rotate-45 -translate-y-2" : "w-2"}`} />
                    </div>
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        {...ANIMATION_CONFIG.menu}
                        className="absolute top-full left-4 right-4 mt-2 p-6 bg-[#0C2B56] shadow-2xl rounded-3xl flex flex-col gap-6 text-center lg:hidden border border-[#1B5299]/50 backdrop-blur-xl"
                    >
                        {NAV_LINKS.map((link) => (
                            <MobileNavLink
                                key={link.name}
                                link={link}
                                isHomePage={isHomePage}
                                onNavClick={handleNavClick}
                                onClose={closeMenu}
                            />
                        ))}
                        <button
                            onClick={handleContactClick}
                            className="bg-gradient-to-r from-[#4885CE] to-[#1B5299] text-white p-4 rounded-2xl font-black uppercase text-sm tracking-widest shadow-lg"
                            style={{ fontFamily: "'Orbitron', sans-serif" }}
                        >
                            Contact Us
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

const NavLink = ({ link, isHomePage, onNavClick, styles }) => {
    if (link.type === "page") {
        return (
            <RouterLink 
                to={link.to} 
                className={`px-4 py-2 text-xs font-black uppercase rounded-xl transition-all ${styles.navLink}`}
                style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
                {link.name}
            </RouterLink>
        );
    }

    return isHomePage ? (
        <ScrollLink
            to={link.to}
            spy={true}
            smooth={true}
            offset={SCROLL_CONFIG.offset}
            className={`px-4 py-2 text-xs font-black uppercase rounded-xl cursor-pointer transition-all ${styles.navLink}`}
            activeClass="!text-white !bg-[#1B5299]/50 border border-[#4885CE]/40"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
            {link.name}
        </ScrollLink>
    ) : (
        <button 
            onClick={() => onNavClick(link.to)} 
            className={`px-4 py-2 text-xs font-black uppercase rounded-xl ${styles.navLink}`}
            style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
            {link.name}
        </button>
    );
};

const MobileNavLink = ({ link, isHomePage, onNavClick, onClose }) => {
    if (link.type === "page") {
        return (
            <RouterLink 
                to={link.to} 
                onClick={onClose} 
                className="text-lg font-black text-slate-200 hover:text-white uppercase"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
                {link.name}
            </RouterLink>
        );
    }

    return isHomePage ? (
        <ScrollLink 
            to={link.to} 
            smooth={true} 
            offset={SCROLL_CONFIG.offset} 
            onClick={onClose} 
            className="text-lg font-black text-slate-200 hover:text-white uppercase cursor-pointer"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
            {link.name}
        </ScrollLink>
    ) : (
        <button 
            onClick={() => onNavClick(link.to)} 
            className="text-lg font-black text-slate-200 hover:text-white uppercase"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
            {link.name}
        </button>
    );
};

const ContactButton = ({ isHomePage, onContactClick, styles }) => {
    return isHomePage ? (
        <ScrollLink to="contact" smooth={true} offset={SCROLL_CONFIG.offset}>
            <motion.button 
                {...ANIMATION_CONFIG.button} 
                className={`ml-4 px-6 py-2.5 rounded-xl text-xs font-black uppercase transition-all ${styles.button}`}
                style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
                Contact Us
            </motion.button>
        </ScrollLink>
    ) : (
        <motion.button 
            {...ANIMATION_CONFIG.button} 
            onClick={onContactClick} 
            className={`ml-4 px-6 py-2.5 rounded-xl text-xs font-black uppercase transition-all ${styles.button}`}
            style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
            Contact Us
        </motion.button>
    );
};

export default Navbar;
=======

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
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
