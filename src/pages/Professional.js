import React from 'react';
import './Professional.css';
// Import the images from the assets folder
import faireImage from '../assets/faire.png';
import jjImage from '../assets/j&j.png';
import awsImage from '../assets/CloudClub.png';
import cfpImage from '../assets/poker.png';
import raytracerImage from '../assets/rayTracer.png';
import compilerImage from '../assets/compiler.png';
import octoImage from '../assets/octoprotect.png';

const Professional = () => {
  const sections = {
    internships: [
      {
        title: "Faire - Software Engineering Intern",
        description: "Recommendation System Feature, Latency Reductions, Impression/Context Providers, SDUI",
        image: faireImage  // Use the imported image
      },
      {
        title: "Johnson & Johnson - Data + Backend",
        description: "Backend for Snowflake data updating app, Recon frameworks for data ingestion, ML",
        image: jjImage  // Use the imported image
      }
    ],
    projects: [
      {
        title: "AWS Cloud Club Founder",
        description: "First one in North America, 400+ members",
        image: awsImage  // Add image property
      },
      {
        title: "CFR Poker Optimization",
        description: "Recursive optimization, Nash equilibrium",
        image: cfpImage  // Add image property
      },
      {
        title: "RayTracer",
        description: "Simulating light rays for image rendering",
        image: raytracerImage  // Add image property
      },
      {
        title: "Compiler",
        description: "Scala - convert text to assembly",
        image: compilerImage  // Add image property
      },
      {
        title: "Octoproject",
        description: "Bluetooth security for personal belongings",
        image: octoImage  // Add image property
      },
      {
        title: "Coming soon...",
        description: ""
      }
    ],
    hackathons: [
      {
        title: "Technova (WINNER)",
        description: "Gamified stock investments"
      },
      {
        title: "HackMIT",
        description: "Mood adaptive VR environment"
      },
      {
        title: "SheHacks (WINNER)",
        description: "Squid Games for studying"
      },
      {
        title: "Hack the North",
        description: "Home security discord bot"
      },
      {
        title: "Web3Apps (WINNER)",
        description: "Social media...redefined"
      },
      {
        title: "HawkHacks",
        description: "Computer vision water intake tracker"
      }
    ],
    conferences: [
      {
        title: "Susquehanna Discovery",
      },
      {
        title: "Citadel Boundless",
      },
      {
        title: "Jane Street WISE & WISE Reunion",
      },
      {
        title: "Grace Hopper",
      },
      {
        title: "Harvard WeCode",
      },
      {
        title: "OpenAI Leadership Exchange",
      }
    ]
  };

  return (
    <div className="professional">
      <div className="sections-container">
        {Object.entries(sections).map(([sectionName, items], index) => (
          <section 
            key={sectionName} 
            className={`section ${sectionName === 'hackathons' || sectionName === 'conferences' ? 'compact-section' : ''}`}
          >
            <h2>{sectionName.charAt(0).toUpperCase() + sectionName.slice(1)}</h2>
            <div className="items-grid">
              {items.map((item, index) => (
                <div key={index} className="item">
                  {(sectionName === 'internships' || sectionName === 'projects') && item.image ? (
                    <div className="company-image-container">
                      <img 
                        src={item.image}
                        alt={item.title} 
                        className="company-image"
                      />
                    </div>
                  ) : (
                    <div className="placeholder-image"></div>
                  )}
                  <div className="item-content">
                    <h3>{item.title}</h3>
                    {item.subtitle && <h4>{item.subtitle}</h4>}
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Professional; 