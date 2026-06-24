import React, { useState } from 'react';
import MagneticButton from './MagneticButton';

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('adityakudale2712@gmail.com');
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };
  return (
    <footer className="w-full max-w-[1200px] mx-auto px-6 pt-32 pb-12">
      
      {/* Center CTA */}
      <div className="flex flex-col items-center justify-center text-center mb-24">
        <p className="font-mono text-peacock tracking-widest text-sm mb-4">What's Next?</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 max-w-3xl leading-tight">Let's build scalable systems or collaborate on open-source.</h2>
        <a href="mailto:adityakudale2712@gmail.com" onClick={handleCopyEmail}>
          <MagneticButton className="bg-white text-midnight hover:bg-gray-200 px-10 py-4 rounded-lg font-bold text-lg transition-colors">
            {copied ? "Email Copied! ✓" : "Say Hello"}
          </MagneticButton>
        </a>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-gray-800 pt-8">
        <div className="text-sm text-slate-500 font-sans">
          &copy; 2026 Aditya Kudale
        </div>
        <div className="flex items-center gap-6 text-sm text-slate-500 font-mono">
          <a href="https://github.com/aditya3799" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/adityaa-kudale-b59591203/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="https://x.com/KudaleAdit77859" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
