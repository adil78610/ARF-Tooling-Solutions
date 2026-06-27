import { useState, useMemo } from "react";
import Hero from "../components/Hero";
import { FadeInUp } from "../components/ScrollReveal";
import { motion } from "framer-motion";
import aeroImg from "../assets/aero.jpeg";
import autoImg from "../assets/auto.jpeg";
import electronicsImg from "../assets/electronic.jpeg";

const Home = () => {
  // useMemo use karne se arrays har scroll pe re-create nahi honge
  const services = useMemo(
    () => [
      {
        title: "Aerospace",
        //desc: "Optimized layouts and cohesive design concepts that balance aesthetics, flow, and day-to-day functionality.",
        image: aeroImg,
      },
      {
        title: "Automotive + Mechanical Engineering",
        //desc: "Custom-built cabinetry and made-to-measure furniture designed for your space, style, and storage needs.",
        image: autoImg,
      },
      {
        title: "Electronics",
        //desc: "End-to-end coordination of timelines, budgets, and contractors to deliver a smooth build and high-quality finish.",
        image: electronicsImg,
      },
    ],
    [],
  );

  return (
    <div className="bg-white selection:bg-blue-100">
      <section id="home" className="relative">
        <Hero />
      </section>

      <div className="relative">
        {/* SERVICES SECTION */}
        <section
          id="services"
          className="py-24 bg-white container mx-auto px-6 overflow-hidden"
        >
          <FadeInUp viewport={{ once: true, margin: "-50px" }}>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black uppercase tracking-[0.2em] mb-2">
                Services
              </h2>
              <div className="w-12 h-1 bg-orange-400 mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <ServiceCard key={index} {...service} />
              ))}
            </div>
          </FadeInUp>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 bg-[#F8F7F5]">
          <div className="container mx-auto px-6">
            <FadeInUp viewport={{ once: true, margin: "-100px" }}>
              <div className="flex flex-col lg:flex-row items-center gap-16 max-w-7xl mx-auto">
                <div className="lg:w-1/2 w-full">
                  <img
                    src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=75&w=800"
                    className="rounded-lg shadow-2xl w-full h-[500px] object-cover will-change-transform"
                    alt="About"
                  />
                </div>
                <div className="lg:w-1/2 w-full text-left">
                  <h2 className="text-5xl font-black text-gray-900 leading-tight mb-6 uppercase tracking-tighter">
                    About ARF Tooling Solutions
                  </h2>
                  <div className="w-16 h-1.5 bg-orange-500 mb-8"></div>
                  <div className="space-y-6 text-gray-700 text-lg leading-relaxed font-light">
                    <p>
                      We are committed to delivering customer-focused solutions
                      and serving as a trusted partner in addressing complex
                      machining challenges. Through comprehensive consultation,
                      technical expertise, and dedicated support, we provide
                      both standard and customized tooling solutions tailored to
                      meet the unique requirements of each customer. Our tools
                      are engineered to optimize performance, enhance
                      productivity, and deliver reliable results across a wide
                      range of applications.
                    </p>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <FadeInUp>
              {/* Section Header */}
              <div className="text-center mb-16">
                <h2 className="text-4xl font-black uppercase tracking-[0.2em] mb-2 text-gray-900">
                  Contact <span className="text-blue-600">Us</span>
                </h2>
                <div className="w-12 h-1.5 bg-orange-500 mx-auto"></div>
              </div>

              {/* Form and Map Grid Container */}
              <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto items-stretch">
                {/* Left Side: Professional Clean Contact Form Card */}
                <div className="lg:w-1/2 w-full bg-[#F8F7F5] p-10 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col justify-between">
                  <div>
                    <h3 className="text-3xl font-black uppercase tracking-tighter mb-2 text-gray-900">
                      Precision Meets Productivity
                    </h3>
                    <p className="text-gray-400 mb-8 text-sm font-light italic">
                      Get in touch with Hubballi's engineering experts today.
                    </p>

                    <form
                      className="space-y-6 text-left"
                      onSubmit={(e) => e.preventDefault()}
                    >
                      {/* Full Name Input */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 ml-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          placeholder="Enter your Full Name"
                          className="w-full p-4 rounded-2xl bg-white border border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-300"
                        />
                      </div>

                      {/* Email Input */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 ml-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="@example.com"
                          className="w-full p-4 rounded-2xl bg-white border border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-300"
                        />
                      </div>

                      {/* Message Textarea */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 ml-2">
                          Your Message
                        </label>
                        <textarea
                          placeholder="Tell us about your project..."
                          rows="4"
                          className="w-full p-4 rounded-2xl bg-white border border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all resize-none placeholder:text-gray-300"
                        ></textarea>
                      </div>
                    </form>
                  </div>

                  {/* HIGH-TECH RGB GLOW BUTTON */}
                  <div className="relative group mt-8">
                    <div
                      className="absolute -inset-1 rounded-2xl blur-md opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 bg-gradient-to-r from-blue-500 via-purple-500 via-pink-500 via-orange-400 to-blue-500 bg-[length:200%_auto]"
                      style={{ animation: "glow-shift 3s linear infinite" }}
                    />
                    <button className="relative w-full bg-blue-600 hover:bg-black text-white p-5 rounded-2xl font-black uppercase tracking-widest transition-all duration-500 active:scale-95 text-sm shadow-md">
                      Send Message
                    </button>
                  </div>
                </div>

                {/* Right Side: Google Map */}
                <div className="lg:w-1/2 w-full min-h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white ring-1 ring-gray-100 relative flex">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.3824495572626!2d75.14324277590833!3d15.355799758153403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d726b2b64371%3A0xe5a363717df3d2b2!2sGousiya%20Town%2C%20Hubballi%2C%20Karnataka%20580024!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale hover:grayscale-0 transition-all duration-1000 w-full h-full min-h-[450px]"
                  ></iframe>
                </div>
              </div>
            </FadeInUp>
          </div>

          {/* CSS Keyframe Animation For Glow Effect */}
          <style>{`
            @keyframes glow-shift {
              0% { background-position: 0% center; }
              100% { background-position: 200% center; }
            }
          `}</style>
        </section>
      </div>
    </div>
  );
};

const ServiceCard = ({ title, desc, image }) => (
  <motion.div
    whileHover={{ y: -5 }}
    transition={{ duration: 0.3 }}
    className="flex flex-col bg-[#F8F7F5] rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 will-change-transform"
  >
    <div className="h-64 overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
      />
    </div>
    <div className="p-8 flex-grow">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 leading-tight">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed font-light">{desc}</p>
    </div>
  </motion.div>
);

export default Home;
