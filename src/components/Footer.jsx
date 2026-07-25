import React from "react";
import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-3xl font-bold text-white">NorthPeak</h2>
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-xs mt-2">
              Digital
            </p>

            <p className="text-gray-400 mt-5 leading-7">
              We craft modern websites and digital experiences that help businesses grow.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-2 text-gray-400">
              <li><a href="#services" className="hover:text-cyan-400">Services</a></li>
              <li><a href="#results" className="hover:text-cyan-400">Results</a></li>
              <li><a href="#pricing" className="hover:text-cyan-400">Pricing</a></li>
              <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>

            <div className="space-y-4 text-gray-400">

              <div className="flex items-center gap-3">
                <Mail className="text-cyan-400" size={18} />
                hello@northpeakdigital.com
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-cyan-400" size={18} />
                +1 (555) 123-4567
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="text-cyan-400" size={18} />
                New York, USA
              </div>

            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500">
            © {new Date().getFullYear()} NorthPeak Digital. All rights reserved.
          </p>

          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 mt-4 md:mt-0"
          >
            Built for Digital Heroes Training Task
          </a>

        </div>

      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 h-12 w-12 rounded-full bg-cyan-400 text-black flex items-center justify-center hover:scale-110 transition"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;