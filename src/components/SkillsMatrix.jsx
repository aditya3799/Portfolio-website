import React from 'react';
import { motion } from 'framer-motion';

const SkillsMatrix = () => {
  const languages = [
    { name: 'Rust', highlight: true },
    { name: 'Python', highlight: true },
    { name: 'Java', highlight: false },
    { name: 'C/C++', highlight: false },
    { name: 'SQL', highlight: false },
    { name: 'CUDA', highlight: false },
    { name: 'HTML/CSS', highlight: false }
  ];

  const frameworks = [
    { category: 'AI / ML', items: [
      { name: 'PyTorch', desc: 'GPU Tensors' },
      { name: 'LangChain', desc: 'RAG Pipeline' },
      { name: 'Keras', desc: 'Deep Learning' },
      { name: 'Scikit-learn', desc: 'Modeling' }
    ]},
    { category: 'Data & Automation', items: [
      { name: 'Pandas', desc: 'DataFrames' },
      { name: 'NumPy', desc: 'Matrix Ops' },
      { name: 'Selenium', desc: 'Web Scraping' }
    ]},
    { category: 'Frontend', items: [
      { name: 'React.js', desc: 'Component UI' }
    ]}
  ];

  return (
    <section id="skills" className="w-full max-w-[1200px] mx-auto px-6 py-24">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-3xl md:text-4xl font-bold mb-12 text-white"
      >
        Technical Arsenal
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Languages */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-[#0d1117] border border-gray-800 rounded-xl p-8 hover:border-gray-600 hover:shadow-[0_0_20px_rgba(2,132,199,0.1)] transition-all duration-300"
        >
          <h3 className="text-lg font-semibold text-white mb-6 border-b border-gray-800/80 pb-4">Languages</h3>
          <div className="flex flex-wrap gap-2.5">
            {languages.map((lang, i) => (
              <motion.div 
                key={lang.name}
                whileHover={{ scale: 1.05, backgroundColor: lang.highlight ? '#0369a1' : '#1f2937', color: '#ffffff' }}
                className={`px-3.5 py-1.5 rounded-md border ${lang.highlight ? 'border-peacock bg-peacock/10 text-peacock font-bold shadow-[0_0_10px_rgba(2,132,199,0.2)]' : 'border-gray-800 bg-gray-900/50 text-gray-300'} text-sm font-mono transition-colors cursor-default`}
              >
                {lang.name}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Card 2: Cloud, Data & Ops */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="bg-[#0d1117] border border-gray-800 rounded-xl p-8 hover:border-gray-600 hover:shadow-[0_0_20px_rgba(2,132,199,0.1)] transition-all duration-300 flex flex-col"
        >
          <h3 className="text-lg font-semibold text-white mb-6 border-b border-gray-800/80 pb-4">Cloud, Data & Ops</h3>
          <div className="flex-1 flex flex-col justify-center">
            
            {/* AWS Ecosystem */}
            <div className="relative mb-5">
              <div className="absolute left-[11px] top-6 w-px h-[calc(100%-14px)] bg-gray-800"></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-6 h-6 rounded bg-peacock/10 border border-peacock/30 flex items-center justify-center shrink-0 text-xs">☁️</div>
                <span className="font-mono text-sm text-white font-semibold">AWS Ecosystem</span>
              </div>
              <div className="ml-6 mt-3 flex flex-wrap gap-2 relative">
                <div className="absolute -left-3 top-3 w-3 h-px bg-gray-800"></div>
                <span className="px-2 py-1 text-xs font-mono bg-gray-900/80 rounded border border-gray-800 text-gray-400">Lambda & EventBridge</span>
                <span className="px-2 py-1 text-xs font-mono bg-gray-900/80 rounded border border-gray-800 text-gray-400">Glue</span>
                <span className="px-2 py-1 text-xs font-mono bg-gray-900/80 rounded border border-gray-800 text-gray-400">DynamoDB</span>
              </div>
            </div>

            {/* Databases */}
            <div className="relative mb-5">
              <div className="absolute left-[11px] top-6 w-px h-[calc(100%-14px)] bg-gray-800"></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-6 h-6 rounded bg-olive/10 border border-olive/30 flex items-center justify-center shrink-0 text-xs">🗄️</div>
                <span className="font-mono text-sm text-white font-semibold">Databases</span>
              </div>
              <div className="ml-6 mt-3 flex flex-wrap gap-2 relative">
                <div className="absolute -left-3 top-3 w-3 h-px bg-gray-800"></div>
                <span className="px-2 py-1 text-xs font-mono bg-gray-900/80 rounded border border-gray-800 text-gray-400">MongoDB Atlas</span>
                <span className="px-2 py-1 text-xs font-mono bg-gray-900/80 rounded border border-gray-800 text-gray-400">PostgreSQL</span>
                <span className="px-2 py-1 text-xs font-mono bg-gray-900/80 rounded border border-gray-800 text-gray-400">Qdrant (Vector)</span>
                <span className="px-2 py-1 text-xs font-mono bg-gray-900/80 rounded border border-gray-800 text-gray-400">Supabase</span>
              </div>
            </div>

            {/* DevOps & Tools */}
            <div className="relative">
              {/* No vertical line needed for the last item as there are no children below it */}
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-6 h-6 rounded bg-purple-500/10 border border-purple-500/30 flex items-center justify-center shrink-0 text-xs">⚙️</div>
                <span className="font-mono text-sm text-white font-semibold">DevOps & Tools</span>
              </div>
              <div className="ml-6 mt-3 flex flex-wrap gap-2 relative">
                <div className="absolute -left-3 top-3 w-3 h-px bg-gray-800"></div>
                <span className="px-2 py-1 text-xs font-mono bg-gray-900/80 rounded border border-gray-800 text-gray-400">Docker</span>
                <span className="px-2 py-1 text-xs font-mono bg-gray-900/80 rounded border border-gray-800 text-gray-400">Git</span>
                <span className="px-2 py-1 text-xs font-mono bg-gray-900/80 rounded border border-gray-800 text-gray-400">Linux</span>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Card 3: AI & Frameworks */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="bg-[#0d1117] border border-gray-800 rounded-xl p-8 hover:border-gray-600 hover:shadow-[0_0_20px_rgba(2,132,199,0.1)] transition-all duration-300"
        >
          <h3 className="text-lg font-semibold text-white mb-6 border-b border-gray-800/80 pb-4">AI & Frameworks</h3>
          <div className="flex flex-col gap-6">
            {frameworks.map((category) => (
              <div key={category.category}>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">{category.category}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {category.items.map((fw) => (
                    <motion.div 
                      key={fw.name}
                      whileHover={{ x: 3 }}
                      className="flex flex-col p-2.5 rounded-lg bg-gray-900/30 border border-gray-800 hover:border-gray-600 transition-colors"
                    >
                      <span className="font-semibold text-gray-200 text-sm">{fw.name}</span>
                      <span className="text-xs text-gray-500 font-mono mt-0.5">{fw.desc}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default SkillsMatrix;
