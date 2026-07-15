import React from "react";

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
            </div>
          </div>
        </div>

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
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
