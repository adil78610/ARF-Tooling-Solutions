import React from "react";
import { ThumbsUp, BarChart3, Users, Star, Truck, Flag } from "lucide-react";

const Features = () => {
  const featuresData = [
    {
      id: 1,
      icon: ThumbsUp,
      title: "Exceptional\nPerformance",
    },
    {
      id: 2,
      icon: BarChart3,
      title: "High Productivity\n& Tool Life",
    },
    {
      id: 3,
      icon: Users,
      title: "Global\nSupport",
    },
    {
      id: 4,
      icon: Star,
      title: "Rigid Quality\nStandards",
    },
    {
      id: 5,
      icon: Truck,
      title: "Strong Global\nDistribution",
    },
    {
      id: 6,
      icon: Flag,
      title: "High Quality\nRaw Materials",
    },
  ];

  return (
    <section className="py-16 md:py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto w-full bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
        {/* Top accent bar matching Navbar gradients */}
        <div className="h-1.5 bg-gradient-to-r from-[#0C2B56] via-[#1B5299] to-[#4885CE]" />

        <div className="p-8 md:p-12 lg:p-16">
          {/* Heading */}
          <div className="text-center mb-14 md:mb-16">
            <span 
              className="inline-block text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-[#1B5299] mb-3"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              Why Choose Us
            </span>
            
            {/* Main Heading matching Navbar colors */}
            <h2 
              className="text-xl md:text-2xl lg:text-3xl font-black uppercase tracking-wide leading-snug"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              {/* Precision Cutting Tools For Your: Steel Metallic Gradient */}
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1E293B] via-[#475569] to-[#64748B]">
                Precision Cutting Tools For Your{" "}
              </span>
              
              {/* High-Tech Needs: Navbar Blue Gradient */}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#1B5299] to-[#0C2B56]">
                High-Tech Needs
              </span>
            </h2>

            <div className="w-16 h-1 bg-gradient-to-r from-[#1B5299] to-[#4885CE] rounded-full mx-auto mt-5" />
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-8">
            {featuresData.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className="group flex flex-col items-center text-center cursor-pointer rounded-2xl p-6 transition-all duration-300 hover:bg-slate-50 hover:shadow-md border border-transparent hover:border-slate-100"
                >
                  {/* Icon Badge */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 rounded-full bg-[#1B5299]/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#0C2B56] to-[#1B5299] shadow-lg shadow-blue-900/20 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-blue-900/30 transition-all duration-300 ring-4 ring-white">
                      <Icon
                        className="w-8 h-8 text-[#60A5FA] group-hover:text-white transition-colors duration-300"
                        strokeWidth={2}
                      />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 
                    className="text-[13px] font-bold text-slate-700 uppercase tracking-wider whitespace-pre-line leading-relaxed mb-4 group-hover:text-[#1B5299] transition-colors duration-300"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    {feature.title}
                  </h3>

                  {/* Accent underline */}
                  <div className="w-8 h-1 bg-gradient-to-r from-[#1B5299] to-[#4885CE] rounded-full group-hover:w-20 transition-all duration-500 ease-out" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;