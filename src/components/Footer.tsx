import React from "react";
import Link from "next/link";
import { Droplets, Facebook, Twitter, Linkedin, Instagram, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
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
              Technical Competence, Professional Execution, and Sustainable Commitment. Providing end-to-end solutions for ETP and STP.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <Link key={i} href="#" className="p-2 bg-slate-900 rounded-full hover:bg-primary transition-colors border border-slate-800">
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              {["Home", "About Us", "Services", "Technical Expertise", "Projects", "Compliance"].map(item => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase().replace(/\s+/g, '')}`} className="hover:text-primary transition-colors font-bold">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span className="font-bold">+91 97580 77854<br/>+91 97580 877854</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span className="font-bold">env.greenwave@gmail.com<br/>bhanu.gkv1989@gmail.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Regd. Office</h4>
            <address className="text-slate-400 text-sm not-italic space-y-3 font-medium">
              <p>Singh Complex, Bhari Deendarpur</p>
              <p>Nanauta, Saharanpur</p>
              <p>Uttar Pradesh - 247452</p>
              <p className="pt-4 text-emerald-400 font-bold">Sustainable Solutions for a Cleaner Environment</p>
            </address>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs font-bold">
          <p>© {new Date().getFullYear()} Green Wave Solutions. All Rights Reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-300">Terms of Service</Link>
            <Link href="#" className="hover:text-slate-300">NABL Lab Analysis</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;