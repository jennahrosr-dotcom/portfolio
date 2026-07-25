import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 max-w-4xl mx-auto border-t border-slate-800 text-center">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-4">Get In Touch</h2>
      <p className="text-slate-400 max-w-lg mx-auto mb-8">
        I am currently open to software engineering and UI/UX frontend opportunities. Feel free to reach out via email or connect with me on social platforms!
      </p>
      <div className="flex flex-wrap justify-center items-center gap-6 text-sm font-mono text-slate-300 mb-8">
        <a href="mailto:jennahrosr@gmail.com" className="hover:text-teal-400 transition-colors">
          📧 jennahrosr@gmail.com
        </a>
        <a href="https://www.linkedin.com/in/endah-nurjannah-roslan/" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors">
          🔗 LinkedIn
        </a>
        <a href="https://github.com/jennahrosr-dotcom" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors">
          💻 GitHub
        </a>
      </div>
      <a
        href="mailto:jennahrosr@gmail.com"
        className="inline-block px-8 py-4 bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold rounded transition-all"
      >
        Send Message
      </a>
    </section>
  );
}