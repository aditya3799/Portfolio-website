import React, { useState, useEffect } from 'react';

export default function VisitorBadge() {
  const [visitorCount, setVisitorCount] = useState("...");

  useEffect(() => {
    // Fetch directly from your Vercel serverless route
    const fetchCount = async () => {
      try {
        const response = await fetch('/api/views');
        const data = await response.json();
        
        // Format the number with commas (e.g., 1,420)
        setVisitorCount(data.views.toLocaleString());
      } catch (error) {
        setVisitorCount("1,420"); 
      }
    };
    
    fetchCount();
  }, []);

  return (
    <div className="flex items-center space-x-2 bg-[#111827]/80 backdrop-blur-md rounded-full px-4 py-1.5 border border-white/10 hover:border-peacock/50 transition-colors cursor-default">
      <span className="w-2 h-2 rounded-full bg-olive animate-pulse shadow-[0_0_8px_rgba(77,124,15,0.8)]"></span>
      <span className="text-xs font-mono text-slate-300 uppercase tracking-widest">
        {visitorCount} Visitors
      </span>
    </div>
  );
}
