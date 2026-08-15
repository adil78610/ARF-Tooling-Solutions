import React from "react";
import { CheckCircle2, ShieldCheck, Target, Sparkles } from "lucide-react";
import { FadeInUp } from "../components/ScrollReveal";

function About() {
  return (
    /* pt-24 md:pt-32 add kiya gaya hai taaki Fixed Navbar ke niche gap bane */
    <section id="about" className="pt-24 md:pt-32 pb-12 md:pb-16 bg-white text-slate-800 relative overflow-hidden">
      
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-32 bg-blue-500/5 blur-3xl pointer-events-none rounded-full"></div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-7xl relative z-10">
        <FadeInUp viewport={{ once: true, margin: "-100px" }}>
          
          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Side: Image */}
            <div className="lg:col-span-6 w-full relative">
              <div className="relative group">
                
                {/* Image Frame */}
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=1000"
                    alt="ARF Tooling Solutions Operations"
                    className="w-full h-[320px] sm:h-[380px] lg:h-[420px] object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  
                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>

                  {/* Co-Founder Card Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl border border-slate-200/90 shadow-lg flex items-center gap-3">
                    
                    {/*<div className="relative shrink-0">
                      <img 
                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300" 
                        alt="Co-Founder" 
                        className="w-11 h-11 rounded-lg object-cover border border-slate-200 shadow-xs"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1 mb-0.5">
                        <Sparkles className="w-3 h-3 text-[#1B5299]" />
                        <span 
                          className="text-[9px] font-bold uppercase tracking-wider text-[#1B5299]"
                          style={{ fontFamily: "'Orbitron', sans-serif" }}
                        >
                          Co-Founder
                        </span>
                      </div>
                      <h4 
                        className="text-slate-900 font-bold text-xs sm:text-sm truncate"
                        style={{ fontFamily: "'Orbitron', sans-serif" }}
                      >
                        Sohail Ahmed Mulla
                      </h4>
                    </div>
*/}
                  </div>

                </div>
              </div>
            </div>

            {/* Right Side: Typography Content */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              
              {/* Badge (About Our Company) */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-3 w-fit shadow-xs">
                <Target className="w-3.5 h-3.5 text-[#2563EB]" />
                <span 
                  className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#1B5299]"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  ABOUT OUR COMPANY
                </span>
              </div>

              {/* Title */}
              <h2 
                className="text-xl sm:text-2xl font-black text-slate-800 uppercase tracking-tight leading-snug mb-2"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                ARF TOOLING <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#1B5299] to-[#0C2B56]">SOLUTIONS</span>
              </h2>

              {/* Gradient Divider Line */}
              <div className="w-10 h-0.5 bg-gradient-to-r from-[#1B5299] to-[#4885CE] rounded-full mb-4"></div>

              {/* Main Description */}
              <p 
                className="text-slate-700 text-sm sm:text-[15px] leading-relaxed font-bold mb-5"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                We are committed to delivering customer-focused solutions and serving as a trusted technical partner in addressing complex machining challenges. Through comprehensive consultation and dedicated support, we offer both standard and custom-engineered tooling tailored to optimize performance and elevate productivity.
              </p>

              {/* Highlight Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/60 border border-slate-200/80 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-[#1B5299] shrink-0 mt-0.5" />
                  <div>
                    <h5 
                      className="text-slate-900 font-bold text-sm sm:text-base leading-none mb-1"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      Custom Engineering
                    </h5>
                    <p 
                      className="text-slate-500 text-xs font-semibold"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      Tailored tools designed for exact specs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/60 border border-slate-200/80 shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-[#1B5299] shrink-0 mt-0.5" />
                  <div>
                    <h5 
                      className="text-slate-900 font-bold text-sm sm:text-base leading-none mb-1"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      Quality Assurance
                    </h5>
                    <p 
                      className="text-slate-500 text-xs font-semibold"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      Tested for maximum durability & accuracy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats Counter Row */}
            {/*}  <div className="pt-4 border-t border-slate-200/80 grid grid-cols-3 gap-3 text-center sm:text-left">
                <div>
                  <div 
                    className="text-xl sm:text-2xl font-black text-[#1B5299] leading-none"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    100%
                  </div>
                  <div 
                    className="text-slate-600 text-xs font-bold uppercase tracking-wider mt-1.5"
                    style={{ fontFamily: "'Rajdhani', sans-serif" }}
                  >
                    Quality Focus
                  </div>
                </div>
                <div>
                  <div 
                    className="text-xl sm:text-2xl font-black text-[#2563EB] leading-none"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    24/7
                  </div>
                  <div 
                    className="text-slate-600 text-xs font-bold uppercase tracking-wider mt-1.5"
                    style={{ fontFamily: "'Rajdhani', sans-serif" }}
                  >
                    Technical Support
                  </div>
                </div>
                <div>
                  <div 
                    className="text-xl sm:text-2xl font-black text-[#0C2B56] leading-none"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    ISO
                  </div>
                  <div 
                    className="text-slate-600 text-xs font-bold uppercase tracking-wider mt-1.5"
                    style={{ fontFamily: "'Rajdhani', sans-serif" }}
                  >
                    Standard Quality
                  </div>
                </div>
              </div>
*/}
            </div>

          </div>

        </FadeInUp>
      </div>
    </section>
  );
}

export default About;