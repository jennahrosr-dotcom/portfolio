import React from "react";
import Image from "next/image";
import { projectsData } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-800">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-8 flex items-center">
        <span className="text-teal-400 font-mono text-xl mr-2">03.</span> Featured Projects & Case Studies
      </h2>

      <div className="space-y-12">
        {projectsData.map((project, index) => (
          <div
            key={index}
            className={`rounded-xl border transition-all overflow-hidden grid md:grid-cols-5 gap-6 p-6 ${
              project.isCenterpiece
                ? "bg-slate-900/90 border-teal-500/50 shadow-lg shadow-teal-950/30 ring-1 ring-teal-500/20"
                : "bg-slate-800/40 border-slate-700/50 hover:border-teal-400/50"
            }`}
          >
            {/* Project Screenshot */}
            <div className="md:col-span-2 relative min-h-60 bg-slate-950 rounded-lg overflow-hidden border border-slate-800 flex items-center justify-center">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-top hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content Details */}
            <div className="md:col-span-3 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                  <span
                    className={`text-xs font-mono px-2.5 py-1 rounded border ${
                      project.isCenterpiece
                        ? "text-teal-300 bg-teal-950 font-semibold border-teal-500/60"
                        : "text-teal-400 bg-teal-950/80 border-teal-800/60"
                    }`}
                  >
                    {project.tag}
                  </span>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-slate-950 text-teal-300 border border-slate-700 px-2.5 py-0.5 rounded-full font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-100 mb-3 flex items-center gap-2">
                  {project.title}
                  {project.isCenterpiece && (
                    <span className="text-[10px] bg-teal-500/20 text-teal-300 border border-teal-500/40 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider">
                      Flagship Case Study
                    </span>
                  )}
                </h3>

                {/* Case Study Details */}
                <div className="space-y-2 text-xs sm:text-sm text-slate-300">
                  <p>
                    <strong className="text-slate-100">Challenge:</strong> {project.problem}
                  </p>
                  <p>
                    <strong className="text-slate-100">Solution:</strong> {project.solution}
                  </p>
                  {project.contributions && (
                    <div className="mt-2">
                      <strong className="text-teal-400">Key Technical Contributions:</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1 text-slate-300 pl-1">
                        {project.contributions.map((c, cIdx) => (
                          <li key={cIdx}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Impact & Action Links */}
              <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                <span className="text-xs text-teal-300 font-mono font-medium">⚡ Impact: {project.impact}</span>
                {project.isPrivate ? (
                  <span className="text-xs font-mono text-slate-400 italic">
                    🔒 Private Enterprise Repo (Source Code Confidential)
                  </span>
                ) : (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-slate-300 hover:text-teal-400 transition-colors"
                  >
                    GitHub Repository ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}