import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
<<<<<<< HEAD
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
=======
import { FiChevronLeft, FiChevronRight, FiPause } from "react-icons/fi";

// Images Import
import banner1 from "../assets/banner1.jpg";
//import banner1Mob from "../assets/banner1-mob.jpg"; // Mobile image
import banner2 from "../assets/banner2.jpg";
//import banner2Mob from "../assets/banner2-mob.jpg";
import banner3 from "../assets/banner3.jpg";
//import banner3Mob from "../assets/banner3-mob.jpg";

const content = [
  {
    desktop: banner1,
    //mobile: banner1Mob,
    //title: "Precision Engineering",
    // desc: "Delivering expert engineering and high-quality machining solutions.",
  },
  {
    desktop: banner2,
    //mobile: banner2Mob,
    //title: "Advanced Tooling",
    //desc: "Customized tooling solutions tailored to meet unique requirements.",
  },
  {
    desktop: banner3,
    //mobile: banner3Mob,
    //title: "Reliable Results",
    // desc: "Engineered to optimize performance across a wide range of applications.",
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

  return (
    <div className="relative h-[75vh] md:h-screen w-full overflow-hidden bg-black select-none cursor-pointer">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {/* DESKTOP IMAGE - Only visible on medium screens and up */}
          <img
            src={content[current].desktop}
            alt="Desktop Hero"
            className="hidden md:block w-full h-full object-cover object-center"
          />

          {/* MOBILE IMAGE - Visible on mobile only */}
          <img
            src={content[current].mobile}
            alt="Mobile Hero"
            className="block md:hidden w-full h-full object-cover object-center"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
            <h1 className="text-white text-3xl sm:text-5xl md:text-8xl font-black uppercase tracking-tighter drop-shadow-lg">
              {content[current].title}
            </h1>
            <p className="text-gray-100 text-sm md:text-xl mt-4 max-w-2xl font-light">
              {content[current].desc}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* (Navigation aur Progress bar code yahan niche waise hi rahega...) */}
    </div>
  );
};

export default Hero;
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
