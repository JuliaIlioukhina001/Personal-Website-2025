import React, { useState, useEffect } from 'react';
import './MinWidthWarning.css';

const MinWidthWarning = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const checkWidth = () => {
      setIsVisible(window.innerWidth < 1300);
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
        <h2>Julia Ilioukhina</h2>
        <p>Software Engineering @ Waterloo | Bay Area</p>
        <div className="astronaut-icon">
          <img src="/images/circle.png" alt="Astronaut" style={{width: '100%', height: '100%', objectFit: 'contain'}} />
        </div>
      </div>
    </div>
  );
};

export default MinWidthWarning; 