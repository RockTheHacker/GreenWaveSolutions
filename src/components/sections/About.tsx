
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Target, Heart, Scale } from "lucide-react";

const About = () => {
  const pillars = [
    {
      title: "Vision",
      icon: Eye,
      text: "To be the preferred innovative solutions provider for all water and environmental requirements across the industrial landscape.",
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Mission",
      icon: Target,
      text: "To grow a vibrant environment and water industry through cluster development and targeted efforts across India.",
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Values",
      icon: Heart,
      text: "Integrity, Fairness, and Teamwork. We believe our employees are our most valuable assets.",
      color: "bg-rose-50 text-rose-700",
    },
    {
      title: "Ethics",
      icon: Scale,
      text: "100% solution-driven honesty. A commitment to never stop until the environmental problem is solved.",
      color: "bg-slate-50 text-slate-700",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Our Identity</h2>
          <h3 className="font-headline text-4xl lg:text-5xl font-bold text-slate-900 mb-8 leading-tight">
            Fast-Growing Engineering Force in Industrial Sustainability
          </h3>
          <p className="text-lg text-slate-600 leading-relaxed">
            Green Wave Solutions is a dynamic Indian company built on technical competence and professional execution. We bridge the gap between complex industrial processes and environmental stewardship through 100% solution-driven engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className="border-none shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="pt-8 pb-8 px-6 text-center">
                <div className={`${pillar.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                  <pillar.icon className="w-8 h-8" />
                </div>
                <h4 className="font-headline text-xl font-bold text-slate-900 mb-4">{pillar.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{pillar.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
