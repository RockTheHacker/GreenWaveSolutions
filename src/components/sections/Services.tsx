import React from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleCheck, Microscope, Zap, ClipboardCheck, Settings, Droplets } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Services = () => {
  const offerings = [
    {
      title: "Core Infrastructure",
      icon: Settings,
      description: "Operation, Design, Engineering, Supply, Installation & Commissioning of:",
      items: [
        "Effluent Treatment Plants (ETP)",
        "Sewage Treatment Plants (STP)",
        "Water Treatment Plants (WTP)",
        "UF-RO Systems, MEE- ZLD solutions"
      ],
    },
    {
      title: "Scientific & Lab",
      icon: Microscope,
      description: "In-house NABL-accredited Testing Laboratory analysis of:",
      items: [
        "Water, Wastewater & Air",
        "Soil, Sludge & Noise",
        "Manure & Pesticides",
        "Environmental & Industrial samples"
      ],
    },
    {
      title: "Operation & Enhancement",
      icon: Zap,
      description: "Optimizing existing facilities through:",
      items: [
        "Performance Enhancement & Upgradation",
        "Annual O&M Contracts",
        "Skilled & experienced manpower",
        "Consultation and technical support"
      ],
    },
    {
      title: "Compliance & Safety",
      icon: ClipboardCheck,
      description: "Adherence to statutory requirements for:",
      items: [
        "Pollution Control Boards (PCB)",
        "Ground Water Authorities",
        "Industrial Hygiene Assessment",
        "Technical & Skill Training Programs"
      ],
    },
  ];

  const specialtyAreas = [
    "ETP for Dairy, Sugars, Brewery, and Distillery",
    "STP for hospitals, hotels and townships",
    "Water treatment, DM, Softener, RO, Ultra filtration",
    "Solid waste management",
    "Project management and consultancy"
  ];

  const labImage = PlaceHolderImages.find((img) => img.id === "lab-testing");

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 lg:sticky lg:top-28">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Core Offerings</h2>
            <h3 className="font-headline text-4xl font-bold text-slate-900 mb-6">Integrated Environmental Solutions</h3>
            <p className="text-slate-600 mb-8 leading-relaxed">
              We specialize in integrated water and wastewater treatment solutions, catering to industries, municipalities, and commercial establishments across India.
            </p>
            
            <div className="space-y-4 mb-8">
              <h4 className="font-bold text-slate-900 flex items-center gap-2">
                <Droplets className="text-primary w-5 h-5" /> Specialty Areas
              </h4>
              <div className="grid gap-2">
                {specialtyAreas.map((area) => (
                  <div key={area} className="flex items-center gap-3 text-sm font-semibold text-slate-700 bg-white p-3 rounded-lg border">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {area}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden aspect-video shadow-lg">
              <Image
                src={labImage?.imageUrl || "https://picsum.photos/seed/greenwave-lab/600/400"}
                alt={labImage?.description || "NABL laboratory"}
                width={600}
                height={400}
                className="object-cover"
                data-ai-hint="chemical laboratory"
              />
              <div className="absolute inset-0 bg-primary/20" />
            </div>
          </div>

          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6">
            {offerings.map((cat) => (
              <Card key={cat.title} className="group hover:border-primary/50 transition-colors duration-300">
                <CardHeader>
                  <div className="bg-primary/5 p-3 rounded-lg w-fit mb-4 group-hover:bg-primary/10 transition-colors">
                    <cat.icon className="text-primary w-6 h-6" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-slate-900">{cat.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-6 text-sm font-medium">{cat.description}</p>
                  <ul className="space-y-3">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm font-semibold text-slate-700">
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