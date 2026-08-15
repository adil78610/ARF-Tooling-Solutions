import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {FiChevronLeft, FiChevronRight,} from "react-icons/fi";

import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";

const slides = [
  { desktop: banner1, mobile: banner1 },
  { desktop: banner2, mobile: banner2 },
  { desktop: banner3, mobile: banner3 },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
        prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
      <section className="relative w-full bg-white overflow-hidden">

        {/* Desktop */}
        <div className="hidden md:block">
          <AnimatePresence mode="wait">
            <motion.img
                key={current}
                src={slides[current].desktop}
                alt=""
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full h-auto object-contain"
            />
          </AnimatePresence>
        </div>

        {/* Mobile */}
        <div className="block md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
                key={current}
                initial={{
                  opacity: 0,
                  scale: 1.08,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 1.04,
                  y: -20,
                }}
                transition={{
                  duration: 1,
                  ease: "easeInOut",
                }}
                className="absolute inset-0"
            />
          </AnimatePresence>
        </div>

        {/* Left Arrow */}
        <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition"
        >
          <FiChevronLeft size={24} />
        </button>

        {/* Right Arrow */}
        <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition"
        >
          <FiChevronRight size={24} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
          {slides.map((_, index) => (
              <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-3 w-3 rounded-full transition ${
                      current === index
                          ? "bg-white scale-125"
                          : "bg-white/40"
                  }`}
              />
          ))}
        </div>
      </section>
  );
};
