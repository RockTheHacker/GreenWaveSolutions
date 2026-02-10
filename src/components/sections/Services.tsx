
import React from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleCheck, Microscope, Zap, ClipboardCheck, Settings } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Services = () => {
  const serviceCategories = [
    {
      title: "Core Operations",
      icon: Settings,
      description: "Operation, Design, Engineering, Supply, Installation & Commissioning.",
      items: [
        "Effluent Treatment Plants (ETP)",
        "Sewage Treatment Plants (STP)",
        "Water Treatment Plants (WTP)",
        "UF-RO & MEE-ZLD Solutions"
      ],
    },
    {
      title: "Scientific & Testing",
      icon: Microscope,
      description: "In-house NABL-accredited Testing Laboratory for environment analysis.",
      items: [
        "Treatability Studies",
        "Water & Wastewater Analysis",
        "Air, Soil & Sludge Testing",
        "Pesticides & Noise Monitoring"
      ],
    },
    {
      title: "Technical O&M",
      icon: Zap,
      description: "Annual Operation & Maintenance (O&M) with skilled manpower.",
      items: [
        "Performance Enhancement",
        "Upgradation of existing ETP/STP",
        "High-Performance Chemicals",
        "Plant Operator Training"
      ],
    },
    {
      title: "Regulatory & Hygiene",
      icon: ClipboardCheck,
      description: "Ensuring adherence to statutory and regulatory requirements.",
      items: [
        "Pollution Control Board (PCB)",
        "Ground Water Authorities",
        "Industrial Hygiene Assessment",
        "Skill Development Programs"
      ],
    },
  ];

  const labImage = PlaceHolderImages.find((img) => img.id === "lab-testing");

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 lg:sticky lg:top-28">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Our Core Offerings</h2>
            <h3 className="font-headline text-4xl font-bold text-slate-900 mb-6">Integrated Environmental Solutions</h3>
            <p className="text-slate-600 mb-8 leading-relaxed">
              We specialize in integrated water and wastewater treatment, offering comprehensive end-to-end services from planning to environmental monitoring.
            </p>
            <div className="relative rounded-2xl overflow-hidden aspect-video shadow-lg">
              <Image
                src={labImage?.imageUrl || "https://picsum.photos/seed/greenwave-lab/600/400"}
                alt={labImage?.description || "NABL laboratory for water and environmental testing"}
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
                        <CircleCheck className="w-5 h-5 text-primary shrink-0" />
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
