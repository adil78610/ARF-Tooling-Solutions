import React from "react";

const Partnership = () => {
  return (
    <section className="py-20 px-6 bg-white ">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        {/* Left Side: Image */}
        <div className="w-full md:w-2/5 flex justify-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Business Partnership"
              className="w-full max-w-[320px] aspect-square object-cover rounded-2xl shadow-lg border border-slate-200"
            />
          </div>
        </div>

        {/* Right Side: Text */}
        <div className="w-full md:w-3/5 text-center md:text-left">
          <span 
            className="inline-block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#1B5299] mb-2"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            Our Partnership
          </span>

          <h2 
            className="text-xl sm:text-2xl font-black uppercase tracking-tight text-slate-800 leading-snug mb-6"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            Join Hands With A{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#1B5299] to-[#0C2B56]">
              Trusted Single-Source Partner
            </span>{" "}
            For High-Tech Machining Tools.
          </h2>

          <div className="space-y-4 text-[11px] sm:text-xs leading-relaxed text-justify md:text-left">
            {/* Professional highlight box */}
            <div className="bg-white border border-slate-200 border-l-4 border-l-[#1B5299] p-4 md:p-5 rounded-r-xl shadow-xs">
              <p className="text-slate-700">
                At{" "}
                <span 
                  className="font-bold text-[#1B5299]"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  ARF Tooling Solutions
                </span>
                , we understand the critical need to continuously optimize key
                processes to maximize productivity. Leveraging our deep expertise
                and technical know-how in the machining industry, we are dedicated
                to providing precise, high-performance solutions from a single,
                reliable source.
              </p>
            </div>

            <p className="text-slate-600">
              We believe in fostering strong synergies and building long-term,
              trust-based relationships. As a dynamic and emerging Indian startup,
              we are committed to delivering excellence in project engineering,
              quality assurance, and statistical process control (SPC). By
              integrating advanced technologies from{" "}
              <span className="font-semibold text-slate-800">
                Germany, Italy, Taiwan, and China
              </span>
              , we bring world-class machining capabilities directly to you, backed
              by dedicated, localized support from our team in India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partnership;