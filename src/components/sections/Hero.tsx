import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Droplets, Factory } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Hero = () => {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-industrial");

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold">
            <Droplets className="w-4 h-4" />
            <span>Water & Wastewater Treatment Consultancy</span>
          </div>
          
          <h1 className="font-headline text-5xl lg:text-7xl font-bold leading-tight text-slate-900">
            Sustainable Solutions for a <span className="text-primary italic">Cleaner Environment.</span>
          </h1>
          
          <div className="space-y-4">
            <p className="text-xl font-bold text-slate-800">
              Specialized in ETP & STP Solutions
            </p>
            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              Your Partner in Sustainable Environmental Management. Providing end-to-end solutions for Effluent Treatment Plants (ETP) and Sewage Treatment Plants (STP) from design, operation, maintenance to annual service contracts.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="h-14 px-8 text-lg font-bold group" asChild>
              <a href="#contact">
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-bold" asChild>
              <a href="#services">Our Core Offerings</a>
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200">
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">Turnkey</p>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Project Execution</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">NABL</p>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Accredited Lab</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">24/7</p>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">O&M Support</p>
            </div>
          </div>
        </div>

        <div className="relative h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-1000">
          <Image
            src={heroImage?.imageUrl || "https://picsum.photos/seed/greenwave-hero/1200/800"}
            alt={heroImage?.description || "Modern water treatment facility"}
            fill
            className="object-cover"
            priority
            data-ai-hint="industrial water treatment"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
          
          <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-lg flex items-center gap-6">
            <div className="bg-primary/20 p-4 rounded-xl">
              <Factory className="text-primary w-8 h-8" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Service Providers</p>
              <p className="text-sm text-slate-600">CONSULTANCY & SERVICE PROVIDERS</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-1/2 -z-10" />
    </section>
  );
};

export default Hero;