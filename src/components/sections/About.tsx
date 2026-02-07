
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Target, Heart, Scale, Award } from "lucide-react";

const About = () => {
  const pillars = [
    {
      title: "Vision",
      icon: Eye,
      text: "To be the preferred innovative solutions provider for all water and environmental requirements with advanced technical and cost-effective solutions, and provide better value to customers.",
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Mission",
      icon: Target,
      text: "To be recognised as the most pioneering and flexible provider in the marketplace by focusing on safe, economical, and environmentally sound ways out and grow a vibrant environment and water industry across India.",
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Values",
      icon: Heart,
      text: "Based on fairness and Integrity. We believe in happiness and satisfaction reflected in everything we do for the environment. Our achievement is a result of combined efforts; we are not successful if we are not a team.",
      color: "bg-rose-50 text-rose-700",
    },
    {
      title: "Ethics",
      icon: Scale,
      text: "Adopted the highest ethical standards: always tell the truth, provide 100% sure solutions, and never stop trying until the problem is solved.",
      color: "bg-slate-50 text-slate-700",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Executive Summary</h2>
            <h3 className="font-headline text-4xl lg:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              Fast-Growing Engineering Force in India
            </h3>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                GREEN WAVE SOLUTIONS is a fast-growing and dynamic environmental solutions company in India, committed to delivering sustainable, reliable, and cost-effective services in water and wastewater management.
              </p>
              <p>
                We specialise in integrated water and wastewater treatment solutions, offering comprehensive end-to-end services that include project planning, design, engineering, supply, installation, commissioning, operation & maintenance, and environmental monitoring.
              </p>
              <div className="flex items-center gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <Award className="w-12 h-12 text-primary shrink-0" />
                <p className="text-sm font-bold text-slate-800">
                  Driven by a team of experienced professionals and strategic partners who have successfully executed numerous turnkey projects and operational contracts.
                </p>
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {pillars.map((pillar) => (
              <Card key={pillar.title} className="border-none shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <CardContent className="pt-8 pb-8 px-6">
                  <div className={`${pillar.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6`}>
                    <pillar.icon className="w-7 h-7" />
                  </div>
                  <h4 className="font-headline text-xl font-bold text-slate-900 mb-4">{pillar.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{pillar.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
