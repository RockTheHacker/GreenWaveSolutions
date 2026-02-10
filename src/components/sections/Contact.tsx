"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Send, UserCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Sent!",
      description: "Our principal consultant, Dr. Bhanu Pratap Singh, will contact you shortly.",
    });
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-10">
            <div>
              <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Contact Details</h2>
              <h3 className="font-headline text-4xl font-bold text-slate-900 leading-tight">
                Get In Touch
              </h3>
            </div>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-primary/5 p-4 rounded-xl shrink-0">
                  <UserCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-lg">Dr. Bhanu Pratap Singh</p>
                  <p className="text-sm text-slate-500 font-bold">Principal Consultant</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/5 p-4 rounded-xl shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">+91 97580 77854</p>
                  <p className="font-bold text-slate-900">+91 97580 877854</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/5 p-4 rounded-xl shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-slate-700">env.greenwave@gmail.com</p>
                  <p className="font-bold text-slate-700">bhanu.gkv1989@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/5 p-4 rounded-xl shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Registered Office</p>
                  <p className="font-medium text-slate-700 leading-relaxed text-sm">
                    Green Wave Solutions, Singh Complex,<br />
                    Bhari Deendarpur, Nanauta,<br />
                    Saharanpur, Uttar Pradesh - 247452
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <Card className="border-none shadow-2xl bg-background overflow-hidden">
              <CardContent className="p-8 lg:p-12">
                <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" required className="bg-white border-slate-200" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@company.com" required className="bg-white border-slate-200" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+91 00000 00000" required className="bg-white border-slate-200" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry">Industry / Sector</Label>
                    <Input id="industry" placeholder="e.g. Dairy, Distillery, Sugar" className="bg-white border-slate-200" />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <Label htmlFor="message">Plant Capacity & Requirements</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us about your plant capacity (M3/Day), effluent characteristics, or compliance issues..." 
                      className="min-h-[120px] bg-white border-slate-200"
                      required
                    />
                  </div>
                  <Button type="submit" className="sm:col-span-2 h-14 text-lg font-bold group">
                    Send Consultation Request
                    <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;