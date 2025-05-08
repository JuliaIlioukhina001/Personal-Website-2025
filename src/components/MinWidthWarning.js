import React, { useState, useEffect } from 'react';
import './MinWidthWarning.css';

const MinWidthWarning = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const checkWidth = () => {
      setIsVisible(window.innerWidth < 1470);
    };
    
    // Check on initial load
    checkWidth();
    
    // Add event listener for window resize
    window.addEventListener('resize', checkWidth);
    
    // Clean up
    return () => window.removeEventListener('resize', checkWidth);
  }, []);
  
  if (!isVisible) return null;
  
  return (
    <div className="min-width-warning">
      <div className="warning-content">
        <h2>Sorry! 🤭</h2>
        <p>I don't support mobile/tablet views at the moment.</p>
        <p>Please check out my site on a laptop or try again in August 2025 after my study term is over.</p>
        <div className="astronaut-icon"></div>
      </div>
    </div>
  );
};

export default MinWidthWarning; 