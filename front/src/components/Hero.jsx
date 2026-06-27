import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiPause } from "react-icons/fi";

// ✅ Apni images ko `src/assets/` folder mein zaroor rakhein
// Agar file ka naam .jpeg hai, toh yahan .jpg ko .jpeg kar dein
import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";

const content = [
  {
    image: banner1,
    //title: "Modern Minimalist",
    //desc: "Clean lines and functional spaces for urban living.",
  },
  {
    image: banner2,
    //title: "Luxury Interiors",
    //desc: "Premium finishes and bespoke furniture tailored to you.",
  },
  {
    image: banner3,
    //title: "Commercial Design",
    //desc: "Ergonomic and inspiring workspaces for modern teams.",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const DURATION = 6;

  const nextSlide = () =>
    setCurrent((prev) => (prev === content.length - 1 ? 0 : prev + 1));
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? content.length - 1 : prev - 1));

  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(nextSlide, DURATION * 1000);
      return () => clearInterval(timer);
    }
  }, [current, isPaused]);

  // Handle start of hold
  const handleHoldStart = () => setIsPaused(true);

  // Handle release: resume motion AND jump to next slide immediately
  const handleHoldEnd = () => {
    if (isPaused) {
      setIsPaused(false);
      nextSlide();
    }
  };

  return (
    <div
      className="relative h-[80vh] w-full overflow-hidden bg-black select-none cursor-pointer"
      onMouseDown={handleHoldStart}
      onMouseUp={handleHoldEnd}
      onMouseLeave={handleHoldEnd}
      onTouchStart={handleHoldStart}
      onTouchEnd={handleHoldEnd}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${content[current].image})` }}
        >
          <div className="absolute inset-0 bg-black/50" />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <AnimatePresence>
              {isPaused && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="absolute top-24 md:top-32 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-[10px] font-bold tracking-widest border border-white/20"
                >
                  <FiPause /> HOLDING TO READ
                </motion.div>
              )}
            </AnimatePresence>

            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-white text-4xl md:text-8xl font-black uppercase tracking-tighter"
            >
              {content[current].title}
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-gray-200 text-base md:text-xl mt-4 max-w-2xl font-light italic"
            >
              {content[current].desc}
            </motion.p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-6 md:bottom-10 left-0 w-full px-6 md:px-10 flex flex-col md:flex-row md:justify-between items-center gap-6 md:gap-0 pointer-events-none">
        <div
          className="flex items-center gap-4 z-50 pointer-events-auto order-2 md:order-1"
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          <button
            onClick={prevSlide}
            className="p-3 md:p-4 border border-white/20 rounded-full text-white bg-black/20 backdrop-blur-sm hover:bg-white hover:text-black transition-all"
          >
            <FiChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="p-3 md:p-4 border border-white/20 rounded-full text-white bg-black/20 backdrop-blur-sm hover:bg-white hover:text-black transition-all"
          >
            <FiChevronRight size={24} />
          </button>
        </div>

        <div
          className="flex items-center gap-3 z-50 pointer-events-auto order-1 md:order-2"
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-2">
            {content.map((_, i) => (
              <div
                key={i}
                onMouseDown={(e) => {
                  e.stopPropagation();
                  setCurrent(i);
                }}
                onTouchStart={(e) => {
                  e.stopPropagation();
                  setCurrent(i);
                }}
                className="group relative h-1 w-12 md:w-16 bg-white/20 cursor-pointer overflow-hidden rounded-full"
              >
                {i === current && (
                  <motion.div
                    key={`bar-${current}-${isPaused}`}
                    initial={{ width: "0%" }}
                    animate={{ width: isPaused ? "inherit" : "100%" }}
                    transition={{
                      duration: isPaused ? 0 : DURATION,
                      ease: "linear",
                    }}
                    className="absolute inset-0 bg-blue-500"
                  />
                )}
                {i < current && (
                  <div className="absolute inset-0 bg-blue-300" />
                )}
              </div>
            ))}
          </div>
          <span className="text-white/70 text-[10px] font-bold min-w-[35px]">
            0{current + 1} / 0{content.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
