import React, { useState } from "react";
import companylogo from "../assets/companylogo.svg";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <img
            src={companylogo}
            alt="NorthPeak Digital Logo"
            className="h-14 w-14 object-contain"
          />

          <div>
            <h1 className="text-white text-2xl font-bold tracking-tight">
              NorthPeak
            </h1>

            <p className="text-cyan-400 uppercase tracking-[0.3em] text-xs">
              Digital
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300">
          <li>
            <a
              href="#services"
              className="hover:text-cyan-400 transition duration-300"
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="#results"
              className="hover:text-cyan-400 transition duration-300"
            >
              Results
            </a>
          </li>

          <li>
            <a
              href="#pricing"
              className="hover:text-cyan-400 transition duration-300"
            >
              Pricing
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-cyan-400 transition duration-300"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Desktop CTA */}
        <button className="hidden md:block bg-gradient-to-r from-cyan-400 to-sky-500 text-black font-semibold px-6 py-3 rounded-full hover:scale-105 transition">
          Get Started
        </button>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-950 border-t border-gray-800">
          <ul className="flex flex-col items-center gap-6 py-8 text-gray-300">

            <li>
              <a
                href="#services"
                onClick={() => setMenuOpen(false)}
                className="hover:text-cyan-400"
              >
                Services
              </a>
            </li>

            <li>
              <a
                href="#results"
                onClick={() => setMenuOpen(false)}
                className="hover:text-cyan-400"
              >
                Results
              </a>
            </li>

            <li>
              <a
                href="#pricing"
                onClick={() => setMenuOpen(false)}
                className="hover:text-cyan-400"
              >
                Pricing
              </a>
            </li>

            <li>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="hover:text-cyan-400"
              >
                Contact
              </a>
            </li>

            <button
              onClick={() => setMenuOpen(false)}
              className="bg-gradient-to-r from-cyan-400 to-sky-500 text-black font-semibold px-6 py-3 rounded-full"
            >
              Get Started
            </button>

          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;