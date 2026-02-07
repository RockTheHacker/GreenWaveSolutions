import React from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, FlaskConical, Settings, Microscope, GraduationCap } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Services = () => {
  const serviceCategories = [
    {
      title: "Plant Solutions",
      icon: Settings,
      description: "Design, Supply, Installation, and Commissioning of complex treatment systems.",
      items: ["Effluent Treatment Plants (ETP)", "Sewage Treatment Plants (STP)", "Water Treatment Plants (WTP)", "UF-RO Systems & MEE-ZLD"],
    },
    {
      title: "Scientific Services",
      icon: FlaskConical,
      description: "Treatability studies for complex industrial effluents using advanced chemical analysis.",
      items: ["Treatability Studies", "High-Performance Chemicals", "Process Optimization", "Sludge Management"],
    },
    {
      title: "NABL Laboratory",
      icon: Microscope,
      description: "In-house testing facility for comprehensive environmental assessment.",
      items: ["Water & Wastewater", "Air & Soil Analysis", "Sludge & Manure", "Noise & Pesticides"],
    },
    {
      title: "Training & Hygiene",
      icon: GraduationCap,
      description: "Skill development and workplace safety assessments.",
      items: ["Operator Training", "Chemist Certification", "Industrial Hygiene", "Safety Audits"],
    },
  ];

  const labImage = PlaceHolderImages.find((img) => img.id === "lab-testing");

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 lg:sticky lg:top-28">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Our Services</h2>
            <h3 className="font-headline text-4xl font-bold text-slate-900 mb-6">Comprehensive Environmental Engineering</h3>
            <p className="text-slate-600 mb-8 leading-relaxed">
              We provide end-to-end solutions for water management. From initial feasibility studies to full-scale plant commissioning and ongoing maintenance.
            </p>
            <div className="relative rounded-2xl overflow-hidden aspect-video shadow-lg">
              <Image
                src={labImage?.imageUrl || "https://picsum.photos/seed/greenwave-lab/600/400"}
                alt={labImage?.description || "Laboratory"}
                width={600}
                height={400}
                className="object-cover"
                data-ai-hint="chemical laboratory"
              />
              <div className="absolute inset-0 bg-primary/20" />
            </div>
          </div>

          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6">
            {serviceCategories.map((cat) => (
              <Card key={cat.title} className="group hover:border-primary/50 transition-colors duration-300">
                <CardHeader>
                  <div className="bg-primary/5 p-3 rounded-lg w-fit mb-4 group-hover:bg-primary/10 transition-colors">
                    <cat.icon className="text-primary w-6 h-6" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-slate-900">{cat.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-6 text-sm">{cat.description}</p>
                  <ul className="space-y-3">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
