import React from "react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-wider text-teal-400">
          JANNAH.DEV
        </a>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
          <a href="#about" className="hover:text-teal-400 transition-colors">About</a>
          <a href="#experience" className="hover:text-teal-400 transition-colors">Experience</a>
          <a href="#projects" className="hover:text-teal-400 transition-colors">Projects</a>
          <a href="#skills" className="hover:text-teal-400 transition-colors">Skills</a>
          <a href="#contact" className="hover:text-teal-400 transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
}