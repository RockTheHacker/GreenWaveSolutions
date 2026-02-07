
"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { generateSustainabilityReport } from "@/ai/flows/generate-sustainability-report";
import { Loader2, Sparkles, FileText, Download } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const SustainabilityReport = () => {
  const [criteria, setCriteria] = useState("");
  const [report, setReport] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!criteria.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter some project criteria or data metrics.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await generateSustainabilityReport({ criteria });
      setReport(result.report);
      toast({
        title: "Report Generated",
        description: "Your tailored sustainability report is ready.",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Generation Failed",
        description: "An error occurred while generating the report.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="compliance" className="py-24 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-100 text-sm font-semibold border border-white/20">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Insights</span>
            </div>
            <h3 className="font-headline text-4xl font-bold leading-tight">
              Instant Sustainability & Compliance Reports
            </h3>
            <p className="text-primary-foreground/80 leading-relaxed text-lg">
              Leverage our expert AI tool to generate comprehensive environmental impact reports. Input your project data, and receive a professional assessment aligned with PCB and Ground Water Authority standards.
            </p>
            <div className="space-y-4 pt-6">
              <div className="flex items-center gap-4">
                <div className="bg-white/10 p-2 rounded-lg"><FileText className="w-5 h-5" /></div>
                <span>Regulatory Standards Alignment</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white/10 p-2 rounded-lg"><FileText className="w-5 h-5" /></div>
                <span>Environmental Impact Metrics</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white/10 p-2 rounded-lg"><FileText className="w-5 h-5" /></div>
                <span>Technical Feasibility Overviews</span>
              </div>
            </div>
          </div>

          <Card className="bg-white text-slate-900 border-none shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Report Generator
              </CardTitle>
              <CardDescription>
                Describe your project, effluent types, or desired compliance metrics.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="e.g., Distillery ETP with 500 M3/Day capacity, focusing on COD/BOD reduction and RO permeate quality..."
                className="min-h-[150px] border-slate-200 focus:ring-primary"
                value={criteria}
                onChange={(e) => setCriteria(e.target.value)}
              />
              <Button 
                onClick={handleGenerate} 
                disabled={isLoading}
                className="w-full h-12 text-lg font-bold"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing Data...
                  </>
                ) : (
                  "Generate Report"
                )}
              </Button>

              {report && (
                <div className="mt-8 p-6 bg-slate-50 rounded-xl border border-dashed border-primary/30 animate-in fade-in slide-in-from-top duration-500">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-bold text-primary flex items-center gap-2">
                      <FileText className="w-4 h-4" /> Assessment Result
                    </h4>
                    <Button variant="ghost" size="sm" className="h-8 text-xs gap-1">
                      <Download className="w-3 h-3" /> Save PDF
                    </Button>
                  </div>
                  <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
                    {report}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SustainabilityReport;
