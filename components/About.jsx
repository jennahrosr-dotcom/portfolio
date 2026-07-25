import React from "react";

export default function About() {
  const certifications = [
    { 
      title: "AI Fundamentals Certificate", 
      issuer: "Coursera / Google", 
      date: "Jun 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/WHDN65SXORKD"
    },
    { 
      title: "Google AI Professional Certificate", 
      issuer: "Coursera / Google", 
      date: "Jun 2026",
      url: "https://www.coursera.org/account/accomplishments/specialization/5NE30JQI5JGW"
    },
    { 
      title: "Google Cybersecurity Professional Certificate", 
      issuer: "Coursera / Google", 
      date: "Jun 2026",
      url: "https://www.coursera.org/account/accomplishments/specialization/XRZSWXMQ9XZ3"
    },
    { 
      title: "CGM Academy for Youth Certificate", 
      issuer: "Pepper Labs", 
      date: "Jun 2026",
      url: "https://pepper-s-site-1c7b.thinkific.com/certificates/qitolnsktl"
    },
    { 
      title: "AI Ready Malaysia Series", 
      issuer: "Pepper Labs", 
      date: "Jul 2026",
      url: "https://pepper-s-site-1c7b.thinkific.com/certificates/0jpxnvkfog"
    },
    { 
      title: "Model Context Protocol & Claude Platform", 
      issuer: "Anthropic", 
      date: "Jun 2026",
      url: "https://verify.skilljar.com/c/kpikysk4y4ey"
    },
  ];

  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-800">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-8 flex items-center">
        <span className="text-teal-400 font-mono text-xl mr-2">01.</span> About Me
      </h2>

      {/* Main Container */}
      <div className="space-y-8">
        
        {/* Bio Narrative */}
        <div className="max-w-4xl leading-relaxed text-slate-300 space-y-4 text-base sm:text-lg">
          <p>
            I am an Information Systems Engineering graduate (CGPA 3.54) from Universiti Teknologi MARA (UiTM) Kampus Jasin. My work focuses on frontend engineering, UI/UX design, and enterprise software solutions.
          </p>
          <p>
            I enjoy bridging the gap between user-centered design and functional code—transforming complex technical requirements into intuitive, accessible user interfaces and automated workflow systems.
          </p>
          <p>
            With professional experience spanning full-stack development, automated VAPT reporting engines, and AI platform UI designs, I specialize in creating scalable solutions using modern web technologies.
          </p>
        </div>

        {/* Side-by-Side Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 pt-4">
          
          {/* Column 1: Academic Education */}
          <div className="space-y-6">
            <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/60 hover:border-teal-500/40 transition-colors">
              <h3 className="text-teal-400 font-mono text-xs uppercase tracking-wider mb-2">Education</h3>
              <p className="font-bold text-slate-100 text-sm sm:text-base">
                Bachelor of Information Systems (Hons.) Information Systems Engineering
              </p>
              <p className="text-xs text-slate-400 my-1">
                Universiti Teknologi MARA (UiTM) Kampus Jasin, Melaka
              </p>
              <p className="text-xs text-slate-400 mb-3 font-mono">2022 — 2026</p>
              <span className="text-xs font-mono text-teal-300 bg-teal-950/80 border border-teal-800/60 px-2.5 py-1 rounded-md inline-block">
                CGPA: 3.54 (3x Dean's List)
              </span>
            </div>

            <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/60 hover:border-teal-500/40 transition-colors">
              <h3 className="text-teal-400 font-mono text-xs uppercase tracking-wider mb-2">Foundation</h3>
              <p className="font-bold text-slate-100 text-sm">Computer Science</p>
              <p className="text-xs text-slate-400 my-1">Kolej Matrikulasi Selangor</p>
              <p className="text-xs text-slate-400 mb-3 font-mono">2021 — 2022</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-mono text-teal-300 bg-teal-950/80 border border-teal-800/60 px-2.5 py-1 rounded-md">
                  CGPA: 3.50
                </span>
                <span className="text-xs font-mono text-teal-300 bg-teal-950/80 border border-teal-800/60 px-2.5 py-1 rounded-md">
                  MUET: Band 4.0
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Key Certifications with Links */}
          <div className="bg-slate-900/60 p-5 rounded-xl border border-teal-500/30 flex flex-col justify-between">
            <div>
              <h3 className="text-teal-400 font-mono text-xs uppercase tracking-wider mb-4 flex items-center justify-between">
                <span>Featured Certifications & Training</span>
                <span className="text-[10px] text-teal-300 bg-teal-950 border border-teal-800/80 px-2 py-0.5 rounded">2026</span>
              </h3>
              <ul className="space-y-3 text-xs text-slate-300">
                {certifications.map((cert, idx) => (
                  <li key={idx} className="border-b border-slate-800/80 pb-2.5 last:border-b-0 last:pb-0">
                    <a 
                      href={cert.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="font-medium text-slate-200 hover:text-teal-400 transition-colors inline-flex items-center gap-1.5 group"
                    >
                      <span>{cert.title}</span>
                      <svg className="w-3 h-3 text-slate-500 group-hover:text-teal-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                      </svg>
                    </a>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">{cert.issuer} • {cert.date}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}