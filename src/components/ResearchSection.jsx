import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Award, FileText } from 'lucide-react';

const ResearchSection = () => {
  const publications = [
    {
      title: "Improving Efficiency of XGBoost Regressor with Improved Boosting Loss Function",
      authors: [
        "S. Vispute",
        "I. Pardeshi",
        "S. Tilekar",
        "A. Kudale",
        "V. Kude",
        "P. Kotkar"
      ],
      conference: "2025 International Conference on Artificial Intelligence and Quantum Computation-Based Sensor Application (ICAIQSA)",
      publisher: "IEEE",
      index: "IEEE Xplore",
      year: "2025",
      type: "Peer-Reviewed Conference Paper",
      link: "https://ieeexplore.ieee.org/",
      abstract: "Formulated and evaluated an optimized loss function for XGBoost regression models to accelerate convergence and reduce prediction error across non-linear feature topologies."
    }
  ];

  return (
    <section id="research" className="w-full max-w-[1200px] mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full bg-peacock/10 border border-peacock/20 text-peacock font-mono text-xs uppercase tracking-wider">
            <BookOpen size={14} />
            Academic & Applied Research
          </div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-3xl md:text-4xl font-bold text-white"
          >
            Publications
          </motion.h2>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {publications.map((pub, idx) => (
          <motion.a
            key={idx}
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: idx * 0.1 }}
            className="group relative bg-[#0d1117] border border-gray-800 rounded-xl p-8 hover:border-peacock/40 hover:shadow-[0_0_30px_rgba(2,132,199,0.15)] transition-all duration-300 block overflow-hidden"
          >
            {/* Background subtle glow effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-peacock/5 rounded-full blur-3xl pointer-events-none group-hover:bg-peacock/10 transition-colors" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono text-xs font-semibold">
                    <Award size={12} />
                    {pub.index}
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-gray-900 border border-gray-800 text-xs font-mono text-gray-300">
                    {pub.year}
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-olive/10 border border-olive/20 text-olive text-xs font-mono">
                    {pub.type}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-peacock transition-colors leading-snug mb-3">
                  {pub.title}
                </h3>

                <p className="text-gray-400 text-sm font-sans mb-3">
                  {pub.authors.map((author, aIdx) => (
                    <span 
                      key={aIdx} 
                      className={author.includes("A. Kudale") ? "text-white font-semibold underline decoration-peacock/50 underline-offset-4" : ""}
                    >
                      {author}{aIdx < pub.authors.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </p>

                <p className="text-gray-400 text-sm italic font-mono mb-4">
                  {pub.conference}, <span className="text-gray-300 font-semibold">{pub.publisher}</span>.
                </p>

                <p className="text-gray-400 text-sm leading-relaxed max-w-3xl">
                  {pub.abstract}
                </p>
              </div>

              <div className="flex md:flex-col items-center md:items-end justify-between shrink-0 gap-3">
                <div className="flex items-center gap-2 text-peacock text-sm font-medium group-hover:translate-x-1 transition-transform">
                  <span>View Paper</span>
                  <ExternalLink size={16} />
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default ResearchSection;
