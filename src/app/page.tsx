
import React from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Expertise from "@/components/sections/Expertise";
import Projects from "@/components/sections/Projects";
import SustainabilityReport from "@/components/sections/SustainabilityReport";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-primary selection:text-white">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Expertise />
      <Projects />
      <SustainabilityReport />
      <Contact />
      <Footer />
      <Toaster />
    </main>
  );
}
