
import React from "react";
import Link from "next/link";
import { Droplets, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <Droplets className="text-white w-6 h-6" />
              </div>
              <span className="font-headline font-bold text-xl tracking-tight">
                Green Wave Solutions
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Leading the way in industrial water and wastewater management. Technical expertise, professional execution, and sustainable commitment.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <Link key={i} href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary transition-colors">
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              {["Home", "About Us", "Services", "Technical Expertise", "Projects", "Compliance"].map(item => (
                <li key={item}><Link href={`#${item.toLowerCase().replace(" ", "")}`} className="hover:text-primary transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Regulatory Compliance</h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              We specialize in services for:
            </p>
            <ul className="space-y-3 text-sm text-slate-300 font-medium">
              <li>• Pollution Control Board (PCB)</li>
              <li>• Ground Water Authorities</li>
              <li>• Environmental Audits</li>
              <li>• Hazard Assessments</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Regd. Office</h4>
            <address className="text-slate-400 text-sm not-italic space-y-3">
              <p>Singh Complex, Bhari Deendarpur</p>
              <p>Nanauta, Saharanpur</p>
              <p>Uttar Pradesh - 247452</p>
              <p className="pt-4 text-primary font-bold">24/7 Support Available</p>
            </address>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} Green Wave Solutions. All Rights Reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-300">Terms of Service</Link>
            <Link href="#" className="hover:text-slate-300">Cookies Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
