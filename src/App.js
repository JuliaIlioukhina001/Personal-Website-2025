import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import GooeyNav from './components/GooeyNav';
import Professional from './pages/Professional';
import Blogs from './pages/Blogs';
import BlogPost from './pages/BlogPost';
import Personal from './pages/Personal';
import TechStack from './components/TechStack';
import CircleParticles from './components/CircleParticles';
import HangingDecorations from './components/HangingDecorations';
import ClickSpark from './components/ClickSpark';
import BlackBackground from './components/BlackBackground';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <BlackBackground />
        <ClickSpark
          sparkColor='#fff'
          sparkSize={10}
          sparkRadius={15}
          sparkCount={8}
          duration={400}
        >
          <div className="App">
            <header className="header">
              {/* Desktop layout */}
              <div className="desktop-header">
                <div className="header-left">
                  <div className="logo-container">
                    <img src="/images/julia-logo.png" alt="Julia Logo" className="julia-logo" />
                    <img src="/images/uw-logo.png" alt="UWaterloo Logo" className="uw-logo" />
                    <span className="subtitle">Software Engineering @ UWaterloo</span>
                  </div>
                </div>

                <GooeyNav />

                <div className="header-right">
                  <div className="motto">Dream it? → Build it.</div>
                  <div className="social-links">
                    <a href="https://www.linkedin.com/in/julia-ilioukhina/" target="_blank" rel="noopener noreferrer">
                      <img src="/images/linkedin.png" alt="LinkedIn" />
                    </a>
                    <a href="https://github.com/juliailioukhina001" target="_blank" rel="noopener noreferrer">
                      <img src="/images/github.png" alt="GitHub" />
                    </a>
                    <a href="https://se-webring.xyz/" target="_blank" rel="noopener noreferrer">
                      <img src="/images/logo_bg_b.png" alt="SE Webring" />
                    </a>
                    <a href="https://x.com/JuliaIlio" target="_blank" rel="noopener noreferrer">
                      <img src="/images/x.png" alt="X" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Mobile layout - two rows */}
              <div className="mobile-header">
                <div className="header-top-row">
                  <div className="mobile-logo-section">
                    <img src="/images/julia-logo.png" alt="Julia Logo" className="mobile-julia-logo" />
                    <span className="mobile-subtitle">Software Engineering @ UWaterloo</span>
                  </div>
                  <div className="social-links">
                    <a href="https://www.linkedin.com/in/julia-ilioukhina/" target="_blank" rel="noopener noreferrer">
                      <img src="/images/linkedin.png" alt="LinkedIn" />
                    </a>
                    <a href="https://github.com/juliailioukhina001" target="_blank" rel="noopener noreferrer">
                      <img src="/images/github.png" alt="GitHub" />
                    </a>
                    <a href="https://se-webring.xyz/" target="_blank" rel="noopener noreferrer">
                      <img src="/images/logo_bg_b.png" alt="SE Webring" />
                    </a>
                    <a href="https://x.com/JuliaIlio" target="_blank" rel="noopener noreferrer">
                      <img src="/images/x.png" alt="X" />
                    </a>
                  </div>
                </div>

                <div className="header-bottom-row">
                  <GooeyNav />
                </div>
                <div className="header-spacer"></div>
              </div>
            </header>
            
            <TechStack />
            
            <CircleParticles />
            <HangingDecorations />
            
            <div className="route-container">
              <Routes>
                <Route path="/" element={<Professional />} />
                <Route path="/blogs" element={<Blogs />} />
                <Route path="/blog/:title" element={<BlogPost />} />
                <Route path="/personal" element={<Personal />} />
                
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
            
            <Footer />
          </div>
        </ClickSpark>
      </Router>
    </>
  );
}

export default App;
