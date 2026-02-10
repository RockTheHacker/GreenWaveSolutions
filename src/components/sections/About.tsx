import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Target, Heart, Scale, Award, ShieldCheck } from "lucide-react";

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
      text: "To be recognised as the most pioneering and flexible provider in the marketplace by focusing on safe, economical, and environmentally sound ways out and grow a vibrant environment and the water industry to contribute to sustainable and economic growth across India through effective and comprehensive cluster development, active and targeted efforts.",
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Values",
      icon: Heart,
      text: "Based on fairness and Integrity. Our employees are the most valuable assets, and we treat each other with respect and fairness. We believe in happiness and satisfaction reflected in everything we do for the environment. We are not successful if we are not a team. Our achievement as a company is a result of the combined efforts of each individual.",
      color: "bg-rose-50 text-rose-700",
    },
    {
      title: "Ethics",
      icon: Scale,
      text: "Adopted the highest set of ethical standards in our dealing always tell the truth, always provide a solution that we are 100% sure, never give up or stop trying, unless the problem is solved, and every member of the organization remain committed to supporting their peers in their efforts.",
      color: "bg-slate-50 text-slate-700",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Executive Summary</h2>
            <h3 className="font-headline text-4xl lg:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              Fast-Growing Engineering Force in India
            </h3>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                GREEN WAVE SOLUTIONS is a fast-growing and dynamic environmental solutions company in India, committed to delivering sustainable, reliable, and cost-effective services in the field of water and wastewater management.
              </p>
              <p>
                Despite being one of the youngest entrants in the sector, the company has rapidly established its presence through technical competence, professional execution, and a strong commitment to environmental compliance.
              </p>
              <p>
                We specialise in integrated water and wastewater treatment solutions, offering comprehensive end-to-end services that include project planning, design, engineering, supply, installation, commissioning, operation & maintenance, and environmental monitoring and testing.
              </p>
              <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <Award className="w-12 h-12 text-primary shrink-0" />
                <p className="text-sm font-bold text-slate-800 leading-relaxed">
                  Driven by experienced professionals and strategic partners who have successfully executed numerous turnkey projects and operational contracts.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-8">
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
            
            <Card className="border-none shadow-xl bg-primary text-white">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <ShieldCheck className="w-8 h-8 text-emerald-300" />
                  <h4 className="text-2xl font-bold">Standards of Excellence</h4>
                </div>
                <p className="text-primary-foreground/90 text-sm leading-relaxed">
                  Strive to achieve excellence, always give customers more than they expect, support and environment where new ideas are cherished and where different opinions and views are highly valued and built on the soundest internal processes and systems possible.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;