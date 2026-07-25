import React from "react";
import { groupedSkills, technicalHighlights } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-800">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-8 flex items-center">
        <span className="text-teal-400 font-mono text-xl mr-2">04.</span> Skills & Technical Highlights
      </h2>

      {/* Software Engineering Technical Highlights */}
      <div className="mb-10 bg-slate-900/60 p-6 rounded-xl border border-teal-500/30">
        <h3 className="text-sm font-mono text-teal-400 uppercase tracking-wider mb-4">
          ⚡ Key Technical Strengths
        </h3>
        <ul className="grid sm:grid-cols-2 gap-3 text-sm text-slate-300">
          {technicalHighlights.map((highlight, idx) => (
            <li key={idx} className="flex items-start">
              <span className="text-teal-400 mr-2">▹</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Grouped Skills */}
      <div className="grid md:grid-cols-2 gap-6">
        {Object.entries(groupedSkills).map(([category, skills], index) => (
          <div key={index} className="bg-slate-800/40 p-6 rounded-xl border border-slate-700/50">
            <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center">
              <span className="w-2 h-2 bg-teal-400 rounded-full mr-2"></span>
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1.5 bg-slate-900 text-teal-300 border border-slate-700 rounded-lg text-xs font-mono"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}