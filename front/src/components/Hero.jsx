import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
    //desc: "Delivering expert engineering and high-quality machining solutions.",
  },
  {
    desktop: banner2,
    //mobile: banner2Mob,
    //title: "Advanced Tooling",
    //desc: "Customized tooling solutions tailored to meet unique requirements.",
  },
  {
    desktop: banner3,
    //mobile: banner3Mob, nako nika lo mai mobile ka size image create kar ko add kar tun.
    //title: "Reliable Results",
    //okay  done desc: "Engineered to optimize performance across a wide range of applications.",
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
