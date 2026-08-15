import React from "react";
import Features from "../components/Features";
import Partnership from "../components/Partnership";
import "../components/LogoSlider";
import Hero from "../components/Hero";
import Products from "../components/Products";
import ContactUs from "../components/ContactUs";

const Home = () => {
  return (
    <div className="bg-white selection:bg-blue-100">
      <section id="home" className="relative">
        <Hero />
      </section>

      <div className="relative bg-white">
        <Partnership />
        <Features />
        <Products />
        <ContactUs />
      </div>
    </div>
  );
};

export default Home;