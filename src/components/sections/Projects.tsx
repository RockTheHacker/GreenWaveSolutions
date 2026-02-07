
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
      capacity: "432 M³/Day",
      technologies: ["DAF", "Anaerobic", "RO", "UF"],
      status: "Active O&M",
    },
    {
      client: "Barmalt Malting India (Rajasthan)",
      capacity: "1500 M³/Day",
      technologies: ["Anaerobic", "ASP", "ACF"],
      status: "Active O&M",
    },
    {
      client: "VRS Foods Ltd (Gwalior & Gulawati)",
      capacity: "850 & 450 M³/Day",
      technologies: ["DAF", "Anaerobic", "ASP"],
      status: "Performance Optimized",
    },
    {
      client: "Varun Beverages (PepsiCo)",
      capacity: "400–600 M³/Day",
      technologies: ["Advanced Filters", "UF-RO"],
      status: "O&M Service",
      location: "Panipat, Bhiwadi, Phillaur"
    },
  ];

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Portfolio</h2>
            <h3 className="font-headline text-4xl font-bold text-slate-900">Successfully Managed Projects</h3>
          </div>
          <Badge variant="outline" className="px-4 py-2 text-primary border-primary/30">
            Current O&M Services
          </Badge>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow className="hover:bg-transparent border-slate-200">
                <TableHead className="py-6 px-8 font-bold text-slate-900">Client Organization</TableHead>
                <TableHead className="py-6 font-bold text-slate-900">Plant Capacity</TableHead>
                <TableHead className="py-6 font-bold text-slate-900">Technologies Utilized</TableHead>
                <TableHead className="py-6 font-bold text-slate-900">Status / Location</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projectsData.map((project, idx) => (
                <TableRow key={idx} className="hover:bg-slate-50/50 transition-colors border-slate-100">
                  <TableCell className="py-8 px-8 align-top">
                    <p className="font-bold text-slate-900 text-lg">{project.client}</p>
                    {project.location && <p className="text-sm text-slate-500 mt-1">{project.location}</p>}
                  </TableCell>
                  <TableCell className="py-8 align-top">
                    <span className="font-mono text-primary font-bold">{project.capacity}</span>
                  </TableCell>
                  <TableCell className="py-8 align-top">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-emerald-50 text-emerald-800 border-emerald-100">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="py-8 align-top">
                    <Badge className="bg-slate-900 text-white font-medium px-4">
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
