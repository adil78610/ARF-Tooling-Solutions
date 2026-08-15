<<<<<<< HEAD
import React from "react";
import Features from "../components/Features";
import Partnership from "../components/Partnership";
import "../components/LogoSlider";
import Hero from "../components/Hero";
import Products from "../components/Products";
import ContactUs from "../components/ContactUs";

const Home = () => {
=======
import { useState, useMemo } from "react";
import Hero from "../components/Hero";
import { FadeInUp } from "../components/ScrollReveal";
import { motion } from "framer-motion";
import honeycomb from "../assets/honeycomb.png";
import circularsaws from "../assets/circularsaws.png";
import slitex from "../assets/slitex.png";

const Home = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ loading: false, msg: "", type: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, msg: "Sending...", type: "info" });

    try {
      await submitContact(formData);
      setStatus({
        loading: false,
        msg: "Thank you! We will contact you soon.",
        type: "success",
      });
      setFormData({ name: "", email: "", message: "" });

      setTimeout(() => setStatus({ loading: false, msg: "", type: "" }), 5000); // 5 seconds wait time
    } catch (err) {
      // Error part if mail not send
      // 1. Check karein agar server ne validation errors bheje hain (Status 422)
      if (err.response && err.response.status === 422) {
        const validationErrors = err.response.data.errors;

        // Email ka pehla error pakadne ke liye (Kyuki humne DNS check lagaya hai)
        const errorMsg = validationErrors.email
          ? validationErrors.email[0]
          : "Validation failed.";

        setStatus({ loading: false, msg: errorMsg, type: "error" });
      }
      // 2. Agar koi aur server error hai (Status 500 etc)
      else if (err.response && err.response.data.message) {
        setStatus({
          loading: false,
          msg: err.response.data.message,
          type: "error",
        });
      }
      // 3. Agar internet ya kuch aur issue hai
      else {
        setStatus({
          loading: false,
          msg: "Something went wrong. Please try again.",
          type: "error",
        });
      }
    }
  };

  //UPDATE: Added 'pdf' field to attach the PDF link to each card
  // Replace "/pdfs/..." with your actual PDF file paths
  const Solutions = useMemo(() => [
    {
      title: "Honeycomb",
      image: honeycomb,
      theme: "blue",
      pdf: "/pdfs/Honeycomb.pdf",
    },
    {
      title: "Circular Saws",
      image: circularsaws,
      theme: "blue",
      pdf: "/pdfs/SawCatalog_2025_EnSpa.pdf",
    },
    {
      title: "Slit EX",
      image: slitex,
      theme: "blue",
      pdf: "/pdfs/SlitEx-DE-EN26.pdf",
    },
  ]);

>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
  return (
    <div className="bg-white selection:bg-blue-100">
      <section id="home" className="relative">
        <Hero />
      </section>

<<<<<<< HEAD
      <div className="relative bg-white">
        <Partnership />
        <Features />
        <Products />
        <ContactUs />
=======
      <div className="relative">
        <section
          id="Solutions"
          className="py-24 bg-white container mx-auto px-6 overflow-hidden"
        >
          <FadeInUp viewport={{ once: true, margin: "-50px" }}>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black uppercase tracking-[0.2em] mb-2">
                Solutions
              </h2>
              <div className="w-12 h-1 bg-orange-400 mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Solutions.map((service, index) => (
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
              <div className="text-center mb-16">
                <h2 className="text-4xl font-black uppercase tracking-[0.2em] mb-2 text-gray-900">
                  Contact <span className="text-blue-600">Us</span>
                </h2>
                <div className="w-12 h-1.5 bg-orange-500 mx-auto"></div>
              </div>

              <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto items-stretch">
                <div className="lg:w-1/2 w-full bg-[#F8F7F5] p-10 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col justify-between">
                  <div>
                    <h3 className="text-3xl font-black uppercase tracking-tighter mb-2 text-gray-900">
                      Precision Meets Productivity
                    </h3>
                    <p className="text-gray-400 mb-8 text-sm font-light italic">
                      Get in touch with Hubballi's engineering experts.
                    </p>

                    {/* STATUS MSG */}
                    {status && status.msg && (
                      <p
                        className={`mb-4 font-bold ${status.type === "error" ? "text-red-600" : "text-blue-600"}`}
                      >
                        {status.msg}
                      </p>
                    )}

                    <form
                      className="space-y-6 text-left"
                      onSubmit={handleSubmit}
                    >
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 ml-2">
                          Full Name
                        </label>
                        <input
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          type="text"
                          placeholder="Enter your Full Name"
                          required
                          className="w-full p-4 rounded-2xl bg-white border border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-300"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 ml-2">
                          Email Address
                        </label>
                        <input
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          type="email"
                          placeholder="@example.com"
                          required
                          className="w-full p-4 rounded-2xl bg-white border border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-300"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 ml-2">
                          Your Message
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your project..."
                          rows="4"
                          required
                          className="w-full p-4 rounded-2xl bg-white border border-gray-200 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all resize-none placeholder:text-gray-300"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        disabled={status.loading}
                        className="relative w-full bg-blue-600 hover:bg-black text-white p-5 rounded-2xl font-black uppercase tracking-widest transition-all duration-500 active:scale-95 text-sm shadow-md disabled:bg-gray-400"
                      >
                        {status.loading ? "Sending..." : "Send Message"}
                      </button>
                    </form>
                  </div>
                </div>

                <div className="lg:w-1/2 w-full min-h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white ring-1 ring-gray-100 relative flex">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.3824495572626!2d75.14324277590833!3d15.355799758153403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d726b2b64371%3A0xe5a363717df3d2b2!2sGousiya%20Town%2C%20Hubballi%2C%20Karnataka%20580024!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    className="grayscale hover:grayscale-0 transition-all duration-1000 w-full h-full min-h-[450px]"
                  ></iframe>
                </div>
              </div>
            </FadeInUp>
          </div>
        </section>
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
      </div>
    </div>
  );
};

<<<<<<< HEAD
export default Home;
=======
// Custom Framed ServiceCard Component wrapped in motion.a for clickable PDF links
const ServiceCard = ({ title, image, theme, pdf }) => {
  const isOrange = theme === "orange";
  const bgClass = isOrange
    ? "bg-orange-600 border-orange-700"
    : "bg-[#1E3A8A] border-[#172554]"; // Deep blue tailwind colors matching your image
  const ringClass = isOrange ? "ring-orange-400" : "ring-blue-700";
  const titleColor = isOrange ? "text-orange-900" : "text-[#1E3A8A]";

  return (
    <motion.a
      href={pdf}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className={`relative ${bgClass} rounded-3xl shadow-xl border-4 flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl group cursor-pointer block`}
    >
      {/* Inner Image Card */}
      <div className="p-3 w-full h-[320px] sm:h-[370px]">
        <div
          className={`relative bg-white rounded-xl shadow-inner p-2 w-full h-full overflow-hidden flex items-center justify-center ring-1 ${ringClass}`}
        >
          <img
            src={image}
            alt={title}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        </div>
      </div>

      {/* Attached File Text Area (Below image) */}
      <div className="flex justify-between items-center px-5 pb-2 text-white/90 text-xs sm:text-sm font-medium">
        <span>Attached File: View Document (PDF)</span>
        {/* Paperclip Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 transform -rotate-45"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
          />
        </svg>
      </div>

      {/* White Title Box with Download Icon at Bottom */}
      <div className="relative w-full bg-white py-4 px-5 flex justify-center items-center mt-auto">
        <h3
          className={`text-2xl font-black ${titleColor} tracking-tight lowercase drop-shadow-sm`}
        >
          {title}
        </h3>

        {/* Download / Down Arrow Icon on the right */}
        <div className="absolute right-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-6 w-6 ${titleColor}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
        </div>
      </div>
    </motion.a>
  );
};

export default Home;
>>>>>>> ae407d9017ccba2e1e8c576aea8e12116b6fa672
