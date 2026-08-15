import React from "react";
<<<<<<< HEAD
import { Link, useNavigate, useLocation } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowUpRight, ShieldCheck, ChevronRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const location = useLocation();

  // Handle Smooth Scroll for Sections (#products, #contact) & Normal Routes (/about, /)
  const handleNavClick = (e, item) => {
    if (item.href.startsWith("#")) {
      e.preventDefault();
      const targetId = item.href.replace("#", "");

      // If already on home page, scroll directly
      if (location.pathname === "/") {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        // If on another page (e.g. /about), navigate to home first, then scroll
        navigate("/");
        setTimeout(() => {
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 300);
      }
    }
  };

  const navLinks = [
    { name: "Home", href: "/", isSection: false },
    { name: "Products", href: "#products", isSection: true },
    { name: "About Us", href: "/about", isSection: false },
    { name: "Contact Us", href: "#contact", isSection: true },
  ];

  return (
    <footer className="bg-[#0C2B56] text-slate-300 border-t border-[#1B5299]/40 font-sans pt-16 pb-8 px-4 sm:px-6 md:px-8 relative overflow-hidden">
      {/* Top Ambient Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-[#4885CE] to-transparent opacity-80 blur-xs" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-12">

          {/* Column 1: Company Info */}
          <div className="md:col-span-5 space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B5299]/30 border border-[#4885CE]/40 text-[#4885CE] text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#4885CE]" />
                <span>Precision Engineering Experts</span>
              </div>

              {/* Title with Techno Font & High-Visibility Logo Colors */}
              <h3 
                className="text-1xl sm:text-2xl font-black tracking-wider uppercase flex flex-wrap items-center gap-2"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                {/* ARF: Metallic Steel Gradient */}
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-[#C5C9CE] to-[#73787F] filter drop-shadow">
                  ARF
                </span>
                
                {/* TOOLING SOLUTIONS: Techno Blue Gradient */}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] via-[#4885CE] to-[#2563EB] filter drop-shadow">
                  TOOLING SOLUTIONS
                </span>
              </h3>

              <p className="text-sm text-slate-300 font-normal leading-relaxed max-w-md pt-1">
                Engineered to optimize performance, enhance productivity, and deliver reliable precision tooling results across demanding engineering applications.
              </p>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#4885CE] inline-block"></span>
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {navLinks.map((item, index) => (
                <li key={index}>
                  {item.isSection ? (
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      className="group flex items-center gap-1.5 hover:text-white transition-colors duration-200 cursor-pointer text-slate-300"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#4885CE] opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                      <span>{item.name}</span>
                    </a>
                  ) : (
                    <Link
                      to={item.href}
                      className="group flex items-center gap-1.5 hover:text-white transition-colors duration-200 text-slate-300"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#4885CE] opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                      <span>{item.name}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Complete Company Address & Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#4885CE] inline-block"></span>
              Contact Details
            </h4>
            
            <div className="space-y-3 text-sm">
              <a
                href="https://maps.google.com/?q=Raza+Town,+Islampur+Road,+Old+Hubli,+Karnataka+-+580024"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-3 rounded-xl bg-[#1B5299]/20 border border-[#1B5299]/40 hover:border-[#4885CE] hover:bg-[#1B5299]/30 transition-all duration-300 group"
              >
                <MapPin className="w-4 h-4 text-[#4885CE] mt-1 shrink-0 group-hover:text-white" />
                <span className="text-slate-300 text-xs flex items-center gap-1 leading-relaxed group-hover:text-white">
                  Raza Town, Islampur Road, Old Hubli, Karnataka - 580024
                  <ArrowUpRight className="w-3 h-3 text-[#4885CE] group-hover:text-white shrink-0" />
                </span>
              </a>

              <a
                href="tel:+919483530617"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#1B5299]/20 border border-[#1B5299]/40 hover:border-[#4885CE] hover:bg-[#1B5299]/30 transition-all duration-300 group"
              >
                <Phone className="w-4 h-4 text-[#4885CE] shrink-0 group-hover:text-white" />
                <span className="text-slate-300 text-xs font-medium group-hover:text-white">+91 94835 30617</span>
              </a>

              <a
                href="mailto:info@arftoolingsolutions.com"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#1B5299]/20 border border-[#1B5299]/40 hover:border-[#4885CE] hover:bg-[#1B5299]/30 transition-all duration-300 group break-all"
              >
                <Mail className="w-4 h-4 text-[#4885CE] shrink-0 group-hover:text-white" />
                <span className="text-slate-300 text-xs font-medium group-hover:text-white">info@arftoolingsolutions.com</span>
              </a>
=======

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 pt-16 pb-8 px-6 font-sans border-t border-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Top Section: Brand and Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left mb-12">
          {/* Column 1: Short About */}
          <div className="space-y-3">
            <h3 className="text-white text-xl font-extrabold uppercase tracking-wider">
              ARF Tooling Solutions
            </h3>
            <p className="text-sm text-gray-500 font-light leading-relaxed">
              Engineered to optimize performance, enhance productivity, and
              deliver reliable results across engineering applications.
            </p>
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div className="flex flex-col md:items-center">
            <div className="text-left">
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">
                Navigation
              </h4>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <a
                  href="#home"
                  className="hover:text-white transition-colors duration-200 font-light"
                >
                  Home
                </a>
                <a
                  href="#Solutions"
                  className="hover:text-white transition-colors duration-200 font-light"
                >
                  Solutions
                </a>
                <a
                  href="#about"
                  className="hover:text-white transition-colors duration-200 font-light"
                >
                  About Us
                </a>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors duration-200 font-light"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-4 text-sm">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Get In Touch
            </h4>
            <div className="space-y-3 font-light text-gray-400">
              <p className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-blue-500">📍</span> Gousiya Town,
                Hubballi, Karnataka, Pincode- 580024
              </p>
              <p className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-blue-500">📞</span>
                <a
                  href="tel:+919483530617"
                  className="hover:text-white transition-colors"
                >
                  +91 94835 30617
                </a>
              </p>
              <p className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-blue-500">✉️</span>
                <a
                  href="mailto:info@arftoolingsolutions.com"
                  className="hover:text-white transition-colors break-all"
                >
                  info@arftoolingsolutions.com
                </a>
              </p>
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
            </div>
          </div>
        </div>

<<<<<<< HEAD
        {/* Bottom Bar */}
        <div className="border-t border-[#1B5299]/40 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© {currentYear} <span className="text-white font-semibold">ARF TOOLING SOLUTIONS</span>. All rights reserved.</p>
          <div className="flex gap-6 text-slate-300 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="text-[#1B5299]">•</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
=======
        {/* Divider Line */}
        <hr className="border-gray-900 my-6" />

        {/* Bottom Section: Copyright & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} ARF TOOLING SOLUTIONS Co. All rights
            reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              Instagram
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              Facebook
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              LinkedIn
            </a>
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
          </div>
        </div>
      </div>
    </footer>
  );
};

<<<<<<< HEAD
export default Footer;
=======
export default Footer;
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
