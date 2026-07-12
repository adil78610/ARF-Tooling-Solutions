import { useState, useMemo } from "react";
import Hero from "../components/Hero";
import { FadeInUp } from "../components/ScrollReveal";
import { motion } from "framer-motion";
import honeycomb from "../assets/honeycomb.png";
import autoImg from "../assets/auto.jpeg";
import electronicsImg from "../assets/electronic.jpeg";
import { submitContact } from '../api/axios'; // Import API function

const Home = () => {
  // 1. FORM DATA STATE ADD KIYA
  // const [formData, setFormData] = useState({
  //   fullName: "",
  //   email: "",
  //   message: "",
  // });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ loading: false, msg: "", type: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 2. LARAVEL CONNECTION LOGIC
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setStatus("Sending...");

  //   try {
  //     const response = await fetch("http://127.0.0.1:8000/api/contact", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Accept: "application/json",
  //       },
  //       body: JSON.stringify(formData),
  //     });

  //     const result = await response.json();
  //     if (result.success) {
  //       setStatus("Message Sent Successfully!");
  //       setFormData({ fullName: "", email: "", message: "" });
  //     } else {
  //       setStatus("Error: " + result.message);
  //     }
  //   } catch (error) {
  //     setStatus("Backend se connect nahi ho pa raha hai!");
  //   }
  // };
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

      setTimeout(() => setStatus({ loading: false, msg: "", type: "" }), 5000);// 5 seconds wait time
    } catch (err) {// Error part if mail not send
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

  const Solutions = useMemo(() => [
    // { title: "Honeycomb", image: Honeycomb },
    { title: "Circular Saws", image: autoImg },
    { title: "SlitEX", image: electronicsImg },
    { title: "Solid Carbide End Mills", image: electronicsImg },
    { title: "Holders and Fixtures", image: electronicsImg },
  ]);

  return (
    <div className="bg-white selection:bg-blue-100">
      <section id="home" className="relative">
        <Hero />
      </section>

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

        {/* CONTACT SECTION - UPDATED */}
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
                    {status && (
                      <p className="mb-4 text-blue-600 font-bold">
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
                        className="relative w-full bg-blue-600 hover:bg-black text-white p-5 rounded-2xl font-black uppercase tracking-widest transition-all duration-500 active:scale-95 text-sm shadow-md"
                      >
                        Send Message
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
      </div>
    </div>
  );
};

const ServiceCard = ({ title, desc, image }) => (
  <motion.div
    whileHover={{ y: -5 }}
    transition={{ duration: 0.3 }}
    className="flex flex-col bg-[#F8F7F5] rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100"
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
    </div>
  </motion.div>
);

export default Home;
