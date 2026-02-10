import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const projectsData = [
    {
      client: "Pilkhani Distillery & Chemical Works",
      location: "Saharanpur",
      capacity: "432",
      scheme: "Equalisation/Neutralisation/DAF/Anaerobic Digester/Activated Sludge Process/Flash Mixer/flocculation/Lamella Clarifier/MGF/UF/RO/sludge Dewatering",
      status: "Active O&M",
    },
    {
      client: "Barmalt Malting India Pvt Ltd",
      location: "Keshwana, Rajasthan",
      capacity: "1500",
      scheme: "Equalization/Anaerobic Digester/ASP/PSF/ACF/Sludge Dewatering",
      status: "Active O&M",
    },
    {
      client: "VRS Foods Ltd",
      location: "Malanpur-Gwalior, MP",
      capacity: "850",
      scheme: "Equalization/ Neutralization/DAF/ Anaerobic Digester (03 Nos)/Activated Sludge Process/sludge Dewatering",
      status: "Active O&M",
    },
    {
      client: "VRS Foods Ltd",
      location: "Gulawati (UP)",
      capacity: "450",
      scheme: "Equalization/ Neutralization /Anaerobic Digester /Activated Sludge Process.",
      status: "Active O&M",
    },
    {
      client: "Varun Beverages (PEPSI)",
      location: "Panipat",
      capacity: "400",
      scheme: "Equalization/ Neutralization /Anaerobic Digester /Activated Sludge Process /Filter- UF- RO in the downstream",
      status: "O&M Service",
    },
    {
      client: "Varun Beverages (PEPSI)",
      location: "Bhiwadi-Rajasthan",
      capacity: "600",
      scheme: "Equalization/ Neutralization /Anaerobic Digester /Activated Sludge Process /Filter- UF- RO in the downstream",
      status: "O&M Service",
    },
    {
      client: "Varun Beverages (PEPSI)",
      location: "Phillaur-Ludhiana, Punjab",
      capacity: "500",
      scheme: "Equalization/ Neutralization /Anaerobic Digester /Activated Sludge Process /Filter",
      status: "O&M Service",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Portfolio</h2>
            <h3 className="font-headline text-4xl font-bold text-slate-900">Projects Handled (O&M Service)</h3>
          </div>
          <Badge variant="outline" className="px-4 py-2 text-primary border-primary/30 font-bold uppercase">
            Active Contracts
          </Badge>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow className="hover:bg-transparent border-slate-200">
                <TableHead className="py-6 px-8 font-bold text-slate-900">Customer Name & Location</TableHead>
                <TableHead className="py-6 font-bold text-slate-900">Capacity (M³/Day)</TableHead>
                <TableHead className="py-6 font-bold text-slate-900">Treatment Scheme</TableHead>
                <TableHead className="py-6 font-bold text-slate-900">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projectsData.map((project, idx) => (
                <TableRow key={idx} className="hover:bg-slate-50/50 transition-colors border-slate-100">
                  <TableCell className="py-8 px-8 align-top">
                    <p className="font-bold text-slate-900 text-lg">{project.client}</p>
                    <p className="text-sm text-slate-500 font-bold mt-1 uppercase tracking-tight">{project.location}</p>
                  </TableCell>
                  <TableCell className="py-8 align-top">
                    <span className="font-mono text-primary font-bold text-lg">{project.capacity}</span>
                  </TableCell>
                  <TableCell className="py-8 align-top max-w-md">
                    <p className="text-xs font-bold text-slate-600 leading-relaxed uppercase">
                      {project.scheme}
                    </p>
                  </TableCell>
                  <TableCell className="py-8 align-top">
                    <Badge className="bg-slate-900 text-white font-bold px-4 py-1">
                      {project.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
};

export default Projects;