import React, { useState, useRef, useEffect, useMemo } from "react";
import { 
  User, 
  Building2, 
  Mail, 
  Phone, 
  MessageSquare, 
  Send, 
  MapPin, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  ChevronDown,
  Search
} from "lucide-react";
import { FadeInUp } from "./ScrollReveal";
import { submitContact } from "../api/axios";

// Complete List of All Countries Worldwide
const ALL_COUNTRIES = [
  { name: "Afghanistan", iso: "af", code: "+93" },
  { name: "Albania", iso: "al", code: "+355" },
  { name: "Algeria", iso: "dz", code: "+213" },
  { name: "Andorra", iso: "ad", code: "+376" },
  { name: "Angola", iso: "ao", code: "+244" },
  { name: "Argentina", iso: "ar", code: "+54" },
  { name: "Armenia", iso: "am", code: "+374" },
  { name: "Australia", iso: "au", code: "+61" },
  { name: "Austria", iso: "at", code: "+43" },
  { name: "Azerbaijan", iso: "az", code: "+994" },
  { name: "Bahrain", iso: "bh", code: "+973" },
  { name: "Bangladesh", iso: "bd", code: "+880" },
  { name: "Belarus", iso: "by", code: "+375" },
  { name: "Belgium", iso: "be", code: "+32" },
  { name: "Brazil", iso: "br", code: "+55" },
  { name: "Canada", iso: "ca", code: "+1" },
  { name: "Chile", iso: "cl", code: "+56" },
  { name: "China", iso: "cn", code: "+86" },
  { name: "Colombia", iso: "co", code: "+57" },
  { name: "Czech Republic", iso: "cz", code: "+420" },
  { name: "Denmark", iso: "dk", code: "+45" },
  { name: "Egypt", iso: "eg", code: "+20" },
  { name: "Finland", iso: "fi", code: "+358" },
  { name: "France", iso: "fr", code: "+33" },
  { name: "Germany", iso: "de", code: "+49" },
  { name: "Greece", iso: "gr", code: "+30" },
  { name: "Hong Kong", iso: "hk", code: "+852" },
  { name: "Hungary", iso: "hu", code: "+36" },
  { name: "India", iso: "in", code: "+91" },
  { name: "Indonesia", iso: "id", code: "+62" },
  { name: "Iran", iso: "ir", code: "+98" },
  { name: "Iraq", iso: "iq", code: "+964" },
  { name: "Ireland", iso: "ie", code: "+353" },
  { name: "Israel", iso: "il", code: "+972" },
  { name: "Italy", iso: "it", code: "+39" },
  { name: "Japan", iso: "jp", code: "+81" },
  { name: "Jordan", iso: "jo", code: "+962" },
  { name: "Kazakhstan", iso: "kz", code: "+7" },
  { name: "Kenya", iso: "ke", code: "+254" },
  { name: "Kuwait", iso: "kw", code: "+965" },
  { name: "Malaysia", iso: "my", code: "+60" },
  { name: "Mexico", iso: "mx", code: "+52" },
  { name: "Morocco", iso: "ma", code: "+212" },
  { name: "Nepal", iso: "np", code: "+977" },
  { name: "Netherlands", iso: "nl", code: "+31" },
  { name: "New Zealand", iso: "nz", code: "+64" },
  { name: "Nigeria", iso: "ng", code: "+234" },
  { name: "Norway", iso: "no", code: "+47" },
  { name: "Oman", iso: "om", code: "+968" },
  { name: "Pakistan", iso: "pk", code: "+92" },
  { name: "Philippines", iso: "ph", code: "+63" },
  { name: "Poland", iso: "pl", code: "+48" },
  { name: "Portugal", iso: "pt", code: "+351" },
  { name: "Qatar", iso: "qa", code: "+974" },
  { name: "Romania", iso: "ro", code: "+40" },
  { name: "Russia", iso: "ru", code: "+7" },
  { name: "Saudi Arabia", iso: "sa", code: "+966" },
  { name: "Singapore", iso: "sg", code: "+65" },
  { name: "South Africa", iso: "za", code: "+27" },
  { name: "South Korea", iso: "kr", code: "+82" },
  { name: "Spain", iso: "es", code: "+34" },
  { name: "Sri Lanka", iso: "lk", code: "+94" },
  { name: "Sweden", iso: "se", code: "+46" },
  { name: "Switzerland", iso: "ch", code: "+41" },
  { name: "Taiwan", iso: "tw", code: "+886" },
  { name: "Thailand", iso: "th", code: "+66" },
  { name: "Turkey", iso: "tr", code: "+90" },
  { name: "Ukraine", iso: "ua", code: "+380" },
  { name: "United Arab Emirates", iso: "ae", code: "+971" },
  { name: "United Kingdom", iso: "gb", code: "+44" },
  { name: "United States", iso: "us", code: "+1" },
  { name: "Vietnam", iso: "vn", code: "+84" }
];

const ContactUs = () => {
  const defaultIndia = ALL_COUNTRIES.find((c) => c.iso === "in") || ALL_COUNTRIES[0];
  const [selectedCountry, setSelectedCountry] = useState(defaultIndia);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState({ loading: false, msg: "", type: "" });

  const filteredCountries = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return ALL_COUNTRIES.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.code.includes(q)
    );
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, msg: "Sending message...", type: "info" });

    const payload = {
      ...formData,
      phone: `${selectedCountry.code} ${formData.phone}`,
    };

    try {
      await submitContact(payload);
      setStatus({
        loading: false,
        msg: "Thank you! Your inquiry has been submitted successfully.",
        type: "success",
      });
      setFormData({ name: "", company: "", email: "", phone: "", message: "" });

      setTimeout(() => setStatus({ loading: false, msg: "", type: "" }), 5000);
    } catch (err) {
      if (err.response && err.response.status === 422) {
        const validationErrors = err.response.data.errors || {};
        const errorMsg =
          validationErrors.email?.[0] ||
          validationErrors.phone?.[0] ||
          "Validation failed. Please check your inputs.";

        setStatus({ loading: false, msg: errorMsg, type: "error" });
      } else if (err.response && err.response.data?.message) {
        setStatus({
          loading: false,
          msg: err.response.data.message,
          type: "error",
        });
      } else {
        setStatus({
          loading: false,
          msg: "Something went wrong. Please try again.",
          type: "error",
        });
      }
    }
  };

  return (
    <section id="contact" className="py-12 md:py-16 bg-white text-slate-900 font-sans relative">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-7xl">
        <FadeInUp>
          <div className="relative bg-white rounded-[24px] sm:rounded-[32px] shadow-xl shadow-slate-200/60 border border-slate-200/80 overflow-hidden">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#1B5299] via-[#2563EB] to-[#4885CE]"></div>

            <div className="p-5 sm:p-8 md:p-10">
              {/* Header */}
              <div className="text-center max-w-2xl mx-auto mb-8 flex flex-col items-center">
                <span 
                  className="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.25em] text-[#1B5299] mb-1.5"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  GET IN TOUCH
                </span>
                
                <h2 
                  className="text-2xl sm:text-3xl font-black uppercase tracking-tight"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1E293B] via-[#475569] to-[#64748B]">
                    CONTACT{" "}
                  </span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#1B5299] to-[#0C2B56]">
                    US
                  </span>
                </h2>

                <div className="w-12 h-0.5 bg-gradient-to-r from-[#1B5299] to-[#4885CE] rounded-full my-3"></div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-xl">
                  Looking for custom tooling solutions or technical expertise? Connect with our engineering team to discuss your project specifications.
                </p>
              </div>

              {/* Form Grid */}
              <div className="bg-slate-50/50 rounded-xl border border-slate-200/70 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-5 sm:p-6 md:p-8 flex flex-col justify-center bg-white">
                  
                  {status.msg && (
                    <div
                      role="alert"
                      className={`p-3 mb-6 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                        status.type === "error"
                          ? "bg-red-50 text-red-700 border border-red-200"
                          : status.type === "success"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-blue-50 text-[#1B5299] border border-blue-200"
                      }`}
                    >
                      {status.type === "error" && <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />}
                      {status.type === "success" && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      {status.type === "info" && <Loader2 className="w-4 h-4 text-[#1B5299] animate-spin shrink-0" />}
                      <span className="flex-1">{status.msg}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label 
                          htmlFor="name" 
                          className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5"
                          style={{ fontFamily: "'Orbitron', sans-serif" }}
                        >
                          <User className="w-3.5 h-3.5 text-[#1B5299]" />
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          type="text"
                          placeholder="Enter Your Full Name"
                          required
                          className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1B5299] focus:ring-2 focus:ring-[#1B5299]/10 outline-none transition-all text-xs font-medium"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label 
                          htmlFor="company" 
                          className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5"
                          style={{ fontFamily: "'Orbitron', sans-serif" }}
                        >
                          <Building2 className="w-3.5 h-3.5 text-[#1B5299]" />
                          Company Name <span className="text-slate-400 lowercase font-sans font-normal"></span>
                        </label>
                        <input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          type="text"
                          placeholder="Enter Your Company Name"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1B5299] focus:ring-2 focus:ring-[#1B5299]/10 outline-none transition-all text-xs font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label 
                          htmlFor="phone" 
                          className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5"
                          style={{ fontFamily: "'Orbitron', sans-serif" }}
                        >
                          <Phone className="w-3.5 h-3.5 text-[#1B5299]" />
                          Phone Number <span className="text-red-500">*</span>
                        </label>

                        <div className="flex rounded-lg bg-slate-50 border border-slate-200 focus-within:bg-white focus-within:border-[#1B5299] focus-within:ring-2 focus-within:ring-[#1B5299]/10 transition-all relative">
                          <div ref={dropdownRef} className="relative">
                            <button
                              type="button"
                              aria-haspopup="listbox"
                              aria-expanded={isDropdownOpen}
                              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                              className="flex items-center gap-1.5 px-2.5 py-2.5 bg-slate-100/90 hover:bg-slate-200/70 border-r border-slate-200 rounded-l-lg text-[11px] font-bold text-slate-800 transition-colors h-full shrink-0"
                            >
                              <img 
                                src={`https://flagcdn.com/w40/${selectedCountry.iso}.png`} 
                                alt={selectedCountry.name} 
                                className="w-4 h-3 object-cover rounded-xs shrink-0" 
                              />
                              <span>{selectedCountry.code}</span>
                              <ChevronDown className="w-3 h-3 text-slate-500" />
                            </button>

                            {isDropdownOpen && (
                              <div className="absolute top-full left-0 mt-1 w-60 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-2 max-h-60 flex flex-col">
                                <div className="relative mb-2">
                                  <Search className="w-3 h-3 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                                  <input
                                    type="text"
                                    placeholder="Search country..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-7 pr-2.5 py-1.5 bg-slate-100 rounded-md text-[11px] outline-none text-slate-800 font-medium placeholder:text-slate-400"
                                  />
                                </div>

                                <div className="overflow-y-auto flex-1 divide-y divide-slate-100">
                                  {filteredCountries.length > 0 ? (
                                    filteredCountries.map((item) => (
                                      <button
                                        key={`${item.iso}-${item.code}`}
                                        type="button"
                                        onClick={() => {
                                          setSelectedCountry(item);
                                          setIsDropdownOpen(false);
                                          setSearchQuery("");
                                        }}
                                        className={`w-full flex items-center justify-between px-2.5 py-2 text-[11px] text-left hover:bg-blue-50 transition-colors ${
                                          selectedCountry.iso === item.iso
                                            ? "bg-blue-50 font-bold text-[#1B5299]"
                                            : "text-slate-700 font-medium"
                                        }`}
                                      >
                                        <span className="flex items-center gap-2 overflow-hidden pr-2">
                                          <img 
                                            src={`https://flagcdn.com/w40/${item.iso}.png`} 
                                            alt={item.name} 
                                            className="w-3.5 h-2.5 object-cover rounded-xs shrink-0" 
                                          />
                                          <span className="truncate">{item.name}</span>
                                        </span>
                                        <span className="text-slate-400 font-semibold shrink-0">{item.code}</span>
                                      </button>
                                    ))
                                  ) : (
                                    <p className="text-[11px] text-slate-400 text-center py-3">No country found</p>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>

                          <input
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            type="tel"
                            placeholder="Enter Your Phone Number"
                            required
                            className="w-full px-3 py-2.5 bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none text-xs font-medium"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label 
                          htmlFor="email" 
                          className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5"
                          style={{ fontFamily: "'Orbitron', sans-serif" }}
                        >
                          <Mail className="w-3.5 h-3.5 text-[#1B5299]" />
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          type="email"
                          placeholder="@example.com"
                          required
                          className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1B5299] focus:ring-2 focus:ring-[#1B5299]/10 outline-none transition-all text-xs font-medium"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label 
                        htmlFor="message" 
                        className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5"
                        style={{ fontFamily: "'Orbitron', sans-serif" }}
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#1B5299]" />
                        Your Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project requirements..."
                        rows={3}
                        required
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1B5299] focus:ring-2 focus:ring-[#1B5299]/10 outline-none transition-all resize-none text-xs font-medium"
                      ></textarea>
                    </div>

                    <div className="relative group rounded-lg p-[1px] overflow-hidden transition-all duration-300">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#1B5299] via-[#2563EB] to-[#4885CE] rounded-lg"></div>

                      <button
                        type="submit"
                        disabled={status.loading}
                        className="relative w-full bg-[#0C2B56] hover:bg-[#081C38] text-white py-3 px-5 rounded-[7px] font-bold uppercase tracking-wider text-[11px] transition-all duration-300 outline-none disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer z-10"
                        style={{ fontFamily: "'Orbitron', sans-serif" }}
                      >
                        {status.loading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-200" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="w-3.5 h-3.5 text-[#60A5FA] group-hover:translate-x-1 transition-all duration-300" />
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                </div>

                {/* Map */}
                <div className="lg:col-span-5 min-h-[300px] lg:min-h-full w-full relative bg-slate-100 flex flex-col justify-end overflow-hidden">
                  <iframe
                    title="ARF Tooling Location"
                    src="https://maps.google.com/maps?q=ARF%20Tooling%20Solutions,%20Hubballi,%20Karnataka&t=&z=17&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
                  ></iframe>

                  <div className="relative z-10 p-4 m-4 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl">
                    <div className="flex items-start gap-2.5">
                      <div className="p-2 rounded-lg bg-blue-50 text-[#1B5299] shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 
                          className="text-slate-900 font-bold text-xs"
                          style={{ fontFamily: "'Orbitron', sans-serif" }}
                        >
                          Hubballi Facility
                        </h4>
                        <p className="text-slate-600 text-[11px] mt-0.5 leading-relaxed">
                          Old Hubli, Karnataka - 580024, India
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </FadeInUp>
      </div>
    </section>
  );
};

export default ContactUs;