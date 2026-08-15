import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Heading Header */}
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
                Hubballi's most trusted.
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

            {/* HIGH-TECH RGB GLOW BUTTON WRAPPER */}
            <div className="relative group mt-8">
              {/* Animated RGB Glow Background Layer */}
              <div
                className="absolute -inset-1 rounded-2xl blur-md opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 bg-gradient-to-r from-blue-500 via-purple-500 via-pink-500 via-orange-400 to-blue-500 bg-[length:200%_auto]"
                style={{
                  animation: "glow-shift 3s linear infinite",
                }}
              />

              {/* Main Button Layer */}
              <button className="relative w-full bg-blue-600 hover:bg-black text-white p-5 rounded-2xl font-black uppercase tracking-widest transition-all duration-500 active:scale-95 text-sm shadow-md">
                Send Message
              </button>
            </div>
          </div>

          {/* Right Side: Page-Fit Embedded Google Map Frame */}
          <div className="lg:w-1/2 w-full min-h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white ring-1 ring-gray-100 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m4!2s0x3bb5ef5b8cb41399:0x85bc45941198f12d!2sGousiya+Town,+Hubballi,+Karnataka!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-1000 min-h-[450px] h-full"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Global CSS Style Tag for Keyframe Animations */}
      <style>{`
        @keyframes glow-shift {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
