import React from "react";
import { Download, ShieldCheck } from "lucide-react";
import { FadeInUp } from "./ScrollReveal";

import aeroengine from "../assets/Aero_Engine.png";
import autoEngine from "../assets/Automotive.png";
import reaming from "../assets/Reaming.png";

const PRODUCTS_DATA = [
  {
    id: 1,
    title: "Aerospace Solutions",
    description: "High-precision cutting and tooling systems designed for aerospace-grade alloys, titanium, and lightweight composites.",
    image: aeroengine,
    catalogPdf: "/pdfs/Honeycomb.pdf" // Aapke public/pdfs/Honeycomb.pdf se map kiya gaya hai
  },
  {
    id: 2,
    title: "Automotive Solutions",
    description: "Engineered tooling solutions tailored for high-volume automotive component production with maximum durability.",
    image: autoEngine,
    catalogPdf: "/pdfs/SawCatalog_2025_EnSpa.pdf" // Aapke public/pdfs/SawCatalog_2025_EnSpa.pdf se map kiya gaya hai
  },
  {
    id: 3,
    title: "Clamping Solutions",
    description: "Advanced workholding and clamping mechanisms providing high rigidity, precision, and repeatability.",
    image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
    catalogPdf: "/pdfs/SlitEx-DE-EN26.pdf" // Aapke public/pdfs/SlitEx-DE-EN26.pdf se map kiya gaya hai
  },
  {
    id: 4,
    title: "Swiss Type Lathe Solutions",
    description: "Ultra-compact and precise tooling assemblies engineered for automatic sliding-head Swiss lathes.",
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&q=80&w=800",
    catalogPdf: "/pdfs/reaming.pdf"
  },
  {
    id: 5,
    title: "Reaming Solutions",
    description: "Precision reamers with optimized micro-geometries designed for tight surface finish and hole tolerances.",
    image: reaming,
    catalogPdf: "/pdfs/reaming.pdf" // Exact match with public/pdfs/reaming.pdf
  },
  {
    id: 6,
    title: "Insert Solutions",
    description: "High-performance indexable carbide inserts featuring advanced PVD/CVD wear-resistant coatings.",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800",
    catalogPdf: "/pdfs/reaming.pdf" // Temporary fallback, replace when you add specific file
  },
  {
    id: 7,
    title: "Milling Solutions",
    description: "Solid carbide end mills and indexable milling cutters engineered for high-speed machining (HSM).",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    catalogPdf: "/pdfs/reaming.pdf"
  },
  {
    id: 8,
    title: "Lathe Solutions",
    description: "Comprehensive turning, grooving, and thread-cutting systems for standard and heavy-duty CNC turning.",
    image: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800",
    catalogPdf: "/pdfs/reaming.pdf"
  },
  {
    id: 9,
    title: "Fixture Solutions",
    description: "Customized modular and dedicated fixture platforms built to optimize production stability and accuracy.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800",
    catalogPdf: "/pdfs/reaming.pdf"
  },
  {
    id: 10,
    title: "Angle Head Solutions",
    description: "Right-angle heads and adjustable angle heads enabling multi-axis machining operations in single setups.",
    image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&q=80&w=800",
    catalogPdf: "/pdfs/reaming.pdf"
  }
];

const Products = () => {
  return (
    <section id="products" name="products" className="pt-12 md:pt-16 pb-6 md:pb-8 bg-white text-slate-900 font-sans">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-7xl">
        <FadeInUp>
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 flex flex-col items-center">
            <span 
              className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em] text-[#1B5299] mb-2"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              ENGINEERING EXCELLENCE
            </span>

            {/* Main Heading */}
            <h2 
              className="text-3xl sm:text-4xl lg:text-3xl font-black uppercase tracking-tight"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1E293B] via-[#475569] to-[#64748B]">
                OUR{" "}
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#1B5299] to-[#0C2B56]">
                PRODUCTS
              </span>
            </h2>

            <div className="w-16 h-1 bg-gradient-to-r from-[#1B5299] to-[#4885CE] rounded-full my-3"></div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Explore our specialized range of high-precision industrial tooling solutions engineered for peak machining performance.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS_DATA.map((product) => (
              <div
                key={product.id}
                className="group bg-[#0C2B56] rounded-2xl border border-[#1B5299]/40 overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-900/30 hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
              >
                {/* Image Container */}
                <div className="relative h-60 w-full overflow-hidden bg-slate-200">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C2B56] via-transparent to-transparent opacity-90"></div>
                  
                  {/* Badge */}
                  <span 
                    className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#0C2B56] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-sm flex items-center gap-1"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1B5299]" /> High Precision
                  </span>
                </div>

                {/* Content Area */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6 line-clamp-3">
                      {product.description}
                    </p>
                  </div>

                  {/* Card Footer Bar */}
                  <div className="pt-4 border-t border-[#1B5299]/50 flex items-center justify-between gap-2">
                    <h3 
                      className="text-base font-black text-white uppercase tracking-wide group-hover:text-[#60A5FA] transition-colors"
                      style={{ fontFamily: "'Orbitron', sans-serif" }}
                    >
                      {product.title}
                    </h3>
                    
                    <a
                      href={product.catalogPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      title={`Download ${product.title} Catalog`}
                      className="p-2.5 rounded-xl bg-[#1B5299]/60 text-white hover:bg-gradient-to-r hover:from-[#4885CE] hover:to-[#1B5299] transition-all duration-300 flex items-center justify-center shrink-0 shadow-md group/btn border border-[#4885CE]/30"
                    >
                      <Download className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeInUp>
      </div>
    </section>
  );
};

export default Products;