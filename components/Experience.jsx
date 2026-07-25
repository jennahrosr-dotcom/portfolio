import React from "react";
import { experienceData } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-800">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-8 flex items-center">
        <span className="text-teal-400 font-mono text-xl mr-2">02.</span> Professional Experience
      </h2>
      <div className="space-y-8">
        {experienceData.map((exp, index) => (
          <div key={index} className="bg-slate-800/30 p-6 rounded-lg border border-slate-800">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-100">{exp.role}</h3>
                <p className="text-teal-400 font-medium">{exp.company}</p>
              </div>
              <span className="text-sm text-slate-400 font-mono mt-1 sm:mt-0">{exp.period}</span>
            </div>
            <ul className="list-disc list-inside space-y-2 text-slate-300 text-sm sm:text-base">
              {exp.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}