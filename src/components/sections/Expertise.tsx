import React from "react";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Droplet, Wind, Activity, CheckCircle2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Expertise = () => {
  const aerobicImage = PlaceHolderImages.find((img) => img.id === "aerobic-system");
  const anaerobicImage = PlaceHolderImages.find((img) => img.id === "anaerobic-system");

  return (
    <section id="expertise" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Technical Specialty</h2>
          <h3 className="font-headline text-4xl font-bold text-slate-900">Advanced Biological Systems</h3>
        </div>

        <Tabs defaultValue="anaerobic" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-3 h-auto p-1 bg-slate-50 border mb-12">
            <TabsTrigger value="anaerobic" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-white font-bold">Anaerobic Systems</TabsTrigger>
            <TabsTrigger value="aerobic" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-white font-bold">Aerobic Systems</TabsTrigger>
            <TabsTrigger value="om" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-white font-bold">O & M Expertise</TabsTrigger>
          </TabsList>

          <TabsContent value="anaerobic" className="mt-0">
            <div className="grid md:grid-cols-2 gap-12 items-center bg-background p-8 rounded-3xl border border-primary/10">
              <div className="relative aspect-square bg-slate-100 rounded-3xl overflow-hidden border order-last md:order-first">
                <Image 
                  src={anaerobicImage?.imageUrl || "https://picsum.photos/seed/anaerobic-1/600/600"} 
                  alt="Anaerobic System" 
                  fill
                  className="object-cover"
                  data-ai-hint="anaerobic digestion"
                />
              </div>
              <div className="space-y-6">
                <div className="inline-block p-4 bg-emerald-100 rounded-2xl text-primary">
                  <Droplet className="w-10 h-10" />
                </div>
                <h4 className="text-3xl font-bold text-slate-900 leading-tight">Anaerobic Biological Treatments</h4>
                <p className="text-slate-600 leading-relaxed font-medium">
                  Specialized reactors for high-strength organic loading and resource recovery.
                </p>
                <div className="grid gap-4">
                  {[
                    "UASB Digesters (Low rate/High rate)",
                    "CST reactor",
                    "Hybrid digesters (Medium/High rate)",
                    "Sludge digestion"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 bg-white p-4 rounded-xl border text-sm font-bold text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="aerobic" className="mt-0">
            <div className="grid md:grid-cols-2 gap-12 items-center bg-background p-8 rounded-3xl border border-primary/10">
              <div className="space-y-6">
                <div className="inline-block p-4 bg-blue-100 rounded-2xl text-primary">
                  <Wind className="w-10 h-10" />
                </div>
                <h4 className="text-3xl font-bold text-slate-900 leading-tight">Aerobic Biological Treatment</h4>
                <p className="text-slate-600 leading-relaxed font-medium">
                  State-of-the-art oxygen-based systems for maximum removal of organic matter.
                </p>
                <div className="grid gap-4">
                  {[
                    "Extended aeration tank",
                    "Sequential batch reactor (SBR)",
                    "Membrane bio reactor (MBR)",
                    "Moving bed bio reactor (MBBR)"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 bg-white p-4 rounded-xl border text-sm font-bold text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative aspect-square bg-slate-100 rounded-3xl overflow-hidden border">
                <Image 
                  src={aerobicImage?.imageUrl || "https://picsum.photos/seed/aerobic-1/600/600"} 
                  alt="Aerobic System" 
                  fill
                  className="object-cover"
                  data-ai-hint="aerobic treatment"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="om" className="mt-0">
            <div className="bg-primary text-white p-12 rounded-3xl space-y-8">
              <div className="flex items-center gap-4">
                <Activity className="w-12 h-12 text-emerald-300" />
                <h4 className="text-4xl font-bold">Operation and Maintenance</h4>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  "Plant maintenance and upgrade",
                  "Annual plant operation facilities",
                  "Consultation and technical support",
                  "Plant operator training",
                  "Skilled manpower deployment",
                  "Statutory regulatory compliance"
                ].map(item => (
                  <div key={item} className="p-4 bg-white/10 rounded-xl text-lg font-bold border border-white/20 flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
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