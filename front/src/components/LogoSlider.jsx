import React from "react";
import knineco from "../assets/Knineco.png";
import mahle from "../assets/Mahle.jpg";
import merlinhawk from "../assets/Merlinhawk.jpg";
import modison from "../assets/Modison.jpg";
import aequs from "../assets/Aequs.png";
import azista from "../assets/Azista.jpg";
import isro from "../assets/isro.png";

const LogoSlider = () => {
  const clientLogos = [
    { name: "Knineco", img: knineco },
    { name: "Mahle", img: mahle },
    { name: "Merlinhawk", img: merlinhawk },
    { name: "Modison", img: modison },
    { name: "Aequs", img: aequs },
    { name: "Azista", img: azista },
    { name: "ISRO", img: isro },
  ];

  return (
    <section className="py-10 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-t border-b border-slate-200/80 overflow-hidden relative">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-24 bg-blue-500/5 blur-3xl pointer-events-none rounded-full"></div>

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-6 text-center relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-2 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse"></span>
          <span 
            className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#1B5299]"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            GLOBAL PARTNERS
          </span>
        </div>

        <h3 
          className="text-base sm:text-lg md:text-xl font-black uppercase tracking-tight text-slate-800"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          TRUSTED BY <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#1B5299] to-[#0C2B56]">INDUSTRY LEADERS</span>
        </h3>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div
          className="relative w-full overflow-hidden flex group py-1"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <style>
            {`
              @keyframes scroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .animate-marquee {
                display: flex;
                width: max-content;
                animation: scroll 28s linear infinite;
              }
              .group:hover .animate-marquee {
                animation-play-state: paused;
              }
            `}
          </style>

          {/* Sliding Track */}
          <div className="animate-marquee items-center py-2">
            {[...clientLogos, ...clientLogos].map((client, index) => (
              <div key={index} className="mx-3 md:mx-4 shrink-0">
                
                {/* Logo Card */}
                <div className="w-32 h-20 md:w-36 md:h-22 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-center p-3.5 transition-all duration-300 hover:border-[#1B5299] hover:bg-white hover:shadow-xl hover:shadow-[#1B5299]/15 hover:-translate-y-1 group/card relative overflow-hidden">
                  
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1B5299] via-[#2563EB] to-[#4885CE] opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>

                  <img
                    src={client.img}
                    alt={client.name}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover/card:scale-105"
                  />
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoSlider;