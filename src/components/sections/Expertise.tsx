
import React from "react";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Droplet, Wind, Building2, FlaskRound as Flask, Activity, CheckCircle2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Expertise = () => {
  const aerobicImage = PlaceHolderImages.find((img) => img.id === "aerobic-system");
  const anaerobicImage = PlaceHolderImages.find((img) => img.id === "anaerobic-system");

  return (
    <section id="expertise" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Our Specialty Areas</h2>
          <h3 className="font-headline text-4xl font-bold text-slate-900">Advanced Technical Solutions</h3>
        </div>

        <Tabs defaultValue="anaerobic" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto p-1 bg-slate-50 border mb-12">
            <TabsTrigger value="anaerobic" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Anaerobic</TabsTrigger>
            <TabsTrigger value="aerobic" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Aerobic</TabsTrigger>
            <TabsTrigger value="industries" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Industries</TabsTrigger>
            <TabsTrigger value="om" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-white">O & M</TabsTrigger>
          </TabsList>

          <TabsContent value="anaerobic" className="mt-0">
            <div className="grid md:grid-cols-2 gap-12 items-center bg-background p-8 rounded-3xl border border-primary/10">
              <div className="space-y-6">
                <div className="inline-block p-4 bg-emerald-100 rounded-2xl text-primary">
                  <Droplet className="w-10 h-10" />
                </div>
                <h4 className="text-3xl font-bold text-slate-900 leading-tight">Anaerobic Biological Treatment</h4>
                <p className="text-slate-600 leading-relaxed">
                  Specialized reactors for high-strength industrial effluents focusing on organic load reduction and biogas recovery.
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    "UASB Digesters (Low rate / High rate)",
                    "CST Reactor (Continuously Stirred Tank)",
                    "Hybrid Digesters (Medium / High rate)",
                    "Sludge Digestion Systems"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 bg-white p-3 rounded-lg border text-sm font-semibold text-slate-700 shadow-sm">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative aspect-square bg-slate-100 rounded-3xl overflow-hidden border">
                <Image 
                  src={anaerobicImage?.imageUrl || "https://picsum.photos/seed/anaerobic-1/600/600"} 
                  alt={anaerobicImage?.description || "Anaerobic System"} 
                  fill
                  className="object-cover"
                  data-ai-hint="anaerobic digestion"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="aerobic" className="mt-0">
            <div className="grid md:grid-cols-2 gap-12 items-center bg-background p-8 rounded-3xl border border-primary/10">
              <div className="relative aspect-square bg-slate-100 rounded-3xl overflow-hidden border order-last md:order-first">
                <Image 
                  src={aerobicImage?.imageUrl || "https://picsum.photos/seed/aerobic-1/600/600"} 
                  alt={aerobicImage?.description || "Aerobic System"} 
                  fill
                  className="object-cover"
                  data-ai-hint="aerobic treatment"
                />
              </div>
              <div className="space-y-6">
                <div className="inline-block p-4 bg-emerald-100 rounded-2xl text-primary">
                  <Wind className="w-10 h-10" />
                </div>
                <h4 className="text-3xl font-bold text-slate-900 leading-tight">Aerobic Biological Treatment</h4>
                <p className="text-slate-600 leading-relaxed">
                  High-efficiency systems for rapid organic decomposition and nutrient removal.
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    "Extended Aeration Tank",
                    "Sequential Batch Reactor (SBR)",
                    "Membrane Bio Reactor (MBR)",
                    "Moving Bed Bio Reactor (MBBR)"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 bg-white p-3 rounded-lg border text-sm font-semibold text-slate-700 shadow-sm">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="industries" className="mt-0">
             <div className="grid md:grid-cols-3 gap-6">
               {[
                 { title: "Dairy & Sugars", desc: "Effluent treatment plants specialized for Dairy and Sugar industries.", icon: Building2 },
                 { title: "Brewery & Distillery", desc: "Specialized solutions for high-strength wash and fermentation wastewater.", icon: Flask },
                 { title: "Hospitals & Hotels", desc: "Sewage treatment plants for hospitals, hotels and townships.", icon: Activity },
               ].map((industry) => (
                 <div key={industry.title} className="bg-background p-8 rounded-3xl border border-primary/10 hover:shadow-lg transition-all">
                   <industry.icon className="w-12 h-12 text-primary mb-6" />
                   <h4 className="text-xl font-bold text-slate-900 mb-4">{industry.title}</h4>
                   <p className="text-sm text-slate-600 leading-relaxed">{industry.desc}</p>
                 </div>
               ))}
             </div>
          </TabsContent>

          <TabsContent value="om" className="mt-0">
            <div className="bg-primary text-white p-12 rounded-3xl space-y-8">
              <div className="text-center">
                <h4 className="text-4xl font-bold mb-4">Operation and Maintenance</h4>
                <p className="text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
                  Professional Annual Operation & Maintenance facilities ensuring statutory compliance.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  "Plant maintenance and upgrade",
                  "Annual plant operation facilities",
                  "Consultation and technical support",
                  "Plant operator training",
                  "Skilled manpower supply",
                  "Technical audits"
                ].map(item => (
                  <div key={item} className="px-6 py-4 bg-white/10 rounded-xl text-sm font-bold border border-white/20 flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Expertise;
