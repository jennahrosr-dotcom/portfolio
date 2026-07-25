import React from "react";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-800">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-8 flex items-center">
        <span className="text-teal-400 font-mono text-xl mr-2">01.</span> About Me
      </h2>
      <div className="grid md:grid-cols-3 gap-8 leading-relaxed text-slate-300">
        <div className="md:col-span-2 space-y-4">
          <p>
            I am an Information Systems Engineering graduate (CGPA 3.54) from Universiti Teknologi MARA (UiTM) Kampus Jasin. My work focuses on software engineering, UI/UX design, and creating responsive web applications.
          </p>
          <p>
            I enjoy bridging the gap between design and functional code—transforming complex requirements into accessible, user-friendly frontend interfaces and automated reporting tools.
          </p>
        </div>
        <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
          <h3 className="text-teal-400 font-semibold mb-3">Education Highlights</h3>
          <p className="font-bold text-slate-100">B.IS (Hons.) Information Systems Engineering</p>
          <p className="text-sm text-slate-400 mb-2">UiTM Kampus Jasin | 2022 - 2026</p>
          <p className="text-xs text-teal-300 bg-teal-900/40 inline-block px-2 py-1 rounded">
            CGPA: 3.54 (3x Dean's List)
          </p>
        </div>
      </div>
    </section>
  );
}