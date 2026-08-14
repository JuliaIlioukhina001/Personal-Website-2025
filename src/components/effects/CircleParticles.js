import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './CircleParticles.css';
import Particles from './Particles';

const CircleParticles = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(location.pathname !== '/personal' && location.pathname !== '/blogs');
  const [scrollVisible, setScrollVisible] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Handle route changes with smooth transitions
  useEffect(() => {
    if (location.pathname === '/personal' || location.pathname === '/blogs') {
      // Fade out when navigating to personal or blogs page
      setIsVisible(false);
      // Don't unmount immediately, wait for fade out
      // The component will still be in DOM but invisible
    } else {
      // Make visible when navigating to other pages
      setIsVisible(true);
    }
  }, [location.pathname]);

  // Hide decorations when scrolling down
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Hide when scrolled down more than 50px
      setScrollVisible(scrollY < 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Handle image loading
  useEffect(() => {
    const img = new Image();
    img.src = '/images/circle.png';
    img.onload = () => setIsLoaded(true);
  }, []);
  
  // Always render the component, but control visibility with CSS
  return (
    <div className={`circle-container ${isVisible && scrollVisible ? 'visible' : 'hidden'} ${isLoaded ? 'loaded' : ''}`}>
      <img 
        src="/images/circle.png" 
        alt="Metallic Circle" 
        className="metallic-circle" 
      />
      <div className="particles-wrapper">
        <Particles
          particleColors={['#ffffff']}
          particleCount={600}
          particleSpread={0.35}
          speed={0.01}
          particleBaseSize={6}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
          cameraDistance={1.5}
          particleHoverFactor={0.1}
          sizeRandomness={0.1}
          className="centered-particles"
        />
      </div>
    </div>
  );
};

export default CircleParticles; 