import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Coffee } from 'lucide-react';

const BeyondTerminal = () => {
  const interests = [
    {
      icon: <Code2 size={20} />,
      text: "Actively collaborating on open-source projects and exploring new frameworks in the developer community."
    },
    {
      icon: <Palette size={20} />,
      text: "Fascinated by modern UI, bold high-contrast aesthetics, and minimalist interior design principles."
    },
    {
      icon: <Coffee size={20} />,
      text: "Recharging offline by catching up on anime, manga, and heartwarming coming-of-age dramas."
    }
  ];

  return (
    <section className="w-full max-w-[800px] mx-auto px-6 py-12 pb-0 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="text-xs tracking-widest text-slate-500 font-mono uppercase mb-8 text-center md:text-left">
          Beyond The Terminal
        </div>

        <div className="flex flex-col gap-3">
          {interests.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ x: 5 }}
              className="group flex items-center gap-4 bg-[#111827]/50 backdrop-blur-sm border border-white/5 rounded-lg p-4 hover:border-peacock/50 transition-all duration-300 cursor-default"
            >
              <div className="text-slate-500 group-hover:text-peacock transition-colors duration-300 shrink-0">
                {item.icon}
              </div>
              <p className="text-slate-400 group-hover:text-white transition-colors duration-300 text-sm md:text-base leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default BeyondTerminal;
