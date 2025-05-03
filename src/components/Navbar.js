import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const [activeIndex, setActiveIndex] = useState(0);
  const navLinksRef = useRef();
  const backgroundRef = useRef();

  const navItems = [
    { path: '/', label: 'Professional' },
    { path: '/personal', label: 'Personal' },
    { path: '/blogs', label: 'Blogs' },
  ];

  useEffect(() => {
    const currentIndex = navItems.findIndex(item => item.path === location.pathname);
    setActiveIndex(currentIndex >= 0 ? currentIndex : 0);
  }, [location]);

  useEffect(() => {
    if (backgroundRef.current && navLinksRef.current) {
      const activeLink = navLinksRef.current.children[activeIndex + 1]; // +1 because of background div
      const linkRect = activeLink.getBoundingClientRect();
      const navRect = navLinksRef.current.getBoundingClientRect();
      
      backgroundRef.current.style.width = `${linkRect.width}px`;
      backgroundRef.current.style.transform = `translateX(${linkRect.left - navRect.left}px)`;
    }
  }, [activeIndex]);

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">Julia</Link>
      </div>
      <div className="nav-links" ref={navLinksRef}>
        <div className="gooey-background" ref={backgroundRef} />
        {navItems.map((item, index) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-link ${index === activeIndex ? 'active' : ''}`}
          >
            {item.label}
          </Link>
        ))}
      </div>
      <div className="social-links">
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
      <svg style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -7"
              result="gooey"
            />
            <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
          </filter>
        </defs>
      </svg>
    </nav>
  );
};

export default Navbar; 