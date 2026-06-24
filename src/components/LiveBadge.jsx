import React, { useEffect, useState } from 'react';
import './LiveBadge.css';

const LiveBadge = () => {
  const [visitors, setVisitors] = useState(1402);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisitors(prev => prev + Math.floor(Math.random() * 3));
      setActive(true);
      setTimeout(() => setActive(false), 500);
    }, 8000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`live-badge clean-panel ${active ? 'active' : ''}`}>
      <span className="live-icon">👁️</span>
      <span className="live-count">{visitors.toLocaleString()} Visitors</span>
      <div className="live-indicator"></div>
    </div>
  );
};

export default LiveBadge;
