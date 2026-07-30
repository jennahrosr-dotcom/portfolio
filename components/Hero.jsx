import React from "react";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto flex flex-col items-start justify-center min-h-screen">
      <p className="text-teal-400 font-mono mb-3">Hi, my name is</p>
      <h1 className="text-4xl sm:text-6xl font-bold text-slate-100 mb-4">
        Endah Nurjannah Binti Roslan
      </h1>
      <h2 className="text-2xl sm:text-4xl font-semibold text-slate-400 mb-6">
        UI/UX Designer & Software Developer
      </h2>
      <p className="text-slate-400 max-w-2xl text-base sm:text-lg mb-8 leading-relaxed">
        Information Systems Engineering graduate transitioning UI/UX design into robust software engineering. I build clean, user-centric web applications and automate complex enterprise workflows using Python, React, and Next.js.
      </p>
      <div className="flex flex-wrap gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-slate-950 font-semibold rounded transition-all"
        >
          View Case Studies
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded border border-slate-700 transition-all"
        >
          📄 Download Resume
        </a>
      </div>
    </section>
  );
}