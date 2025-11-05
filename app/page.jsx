"use client";

import Image from "next/image";
import { FaSolarPanel, FaHome, FaBuilding, FaTools } from "react-icons/fa";
import Testimonial from "./components/testimonials";
import WhyChooseSolarTech from "./components/ChooseSolar";
import Footer from "./components/Footer";
import Services from "./components/Services";
import ClientProject from "./components/ClientProject";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-r from-blue-400 via-indigo-500 to-purple-600">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative w-full h-screen flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/solar.jpeg')" }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 text-white px-6 md:px-0">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-yellow-300">
            Powering a Sustainable Future
          </h1>
          <p className="mt-4 text-lg md:text-2xl text-white max-w-3xl mx-auto">
            Transform your energy consumption with cutting-edge solar technology. Clean, efficient, and cost-effective solutions for a better tomorrow.
          </p>
          <button className="mt-6 bg-orange-500 text-white px-8 py-3 rounded-full text-xl hover:bg-orange-600">
            Get Started
          </button>
        </div>
      </section>

      {/* Client Projects Section */}
      <ClientProject />

      <Services />
      <WhyChooseSolarTech />
      <Testimonial />
      <Footer />
    </div>
  );
}
