import React, { useState, useEffect, useRef } from 'react';
import './Professional.css';
// Import the images from the assets folder
import faireImage from '../assets/faire.png';
import jjImage from '../assets/j&j.png';
import awsImage from '../assets/CloudClub.png';
import cfpImage from '../assets/poker.png';
import raytracerImage from '../assets/rayTracer.png';
import compilerImage from '../assets/compiler.png';
import octoImage from '../assets/octoprotect.png';
import soonImage from '../assets/soon.png'; // Import the soon.png image
import astro from '../assets/astro.png';

// Import hackathon images
import techImage from '../assets/tech.png';
import mitImage from '../assets/mit.png';
import sheImage from '../assets/she.png';
import htnImage from '../assets/htn.png'; // Updated to new image file
import web3Image from '../assets/web3.png';
import hawkImage from '../assets/hawk.png';

// Import conference images
import susqImage from '../assets/sig.png';
import citadelImage from '../assets/boundless.png';
import janeStreetImage from '../assets/wise.png';
import graceHopperImage from '../assets/grace.png';
import wecodeImage from '../assets/harvard.png';
import openaiImage from '../assets/openai.png';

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
        title: "More Coming Soon...",
        description: "Enjoy this astronaut in the meantime",
        image:  astro // Add the soon.png image
      }
    ],
    hackathons: [
      {
        title: "Technova (WINNER)",
        description: "Gamified stock investments",
        image: techImage
      },
      {
        title: "HackMIT",
        description: "Mood adaptive VR environment",
        image: mitImage
      },
      {
        title: "SheHacks (WINNER)",
        description: "Squid Games for studying",
        image: sheImage
      },
      {
        title: "Hack the North",
        description: "Home security discord bot",
        image: htnImage // Updated to use the new image
      },
      {
        title: "Web3Apps (WINNER)",
        description: "Social media...redefined",
        image: web3Image
      },
      {
        title: "HawkHacks",
        description: "Computer vision water intake tracker",
        image: hawkImage
      }
    ],
    // Second set of hackathon images
    hackathons2: [
      {
        title: "EthGlobal",
        description: "Decentralized identity solution",
        image: techImage
      },
      {
        title: "TreeHacks",
        description: "AR navigation for accessibility",
        image: mitImage
      },
      {
        title: "HackHarvard",
        description: "Smart home energy optimization",
        image: sheImage
      },
      {
        title: "MHacks",
        description: "Mental health tracking app",
        image: htnImage
      },
      {
        title: "PennApps",
        description: "Blockchain voting platform",
        image: web3Image
      }
    ],
    conferences: [
      {
        title: "Susquehanna Discovery",
        image: susqImage
      },
      {
        title: "Citadel Boundless",
        image: citadelImage
      },
      {
        title: "Jane Street WISE & WISE Reunion",
        image: janeStreetImage
      },
      {
        title: "Grace Hopper",
        image: graceHopperImage
      },
      {
        title: "Harvard WeCode",
        image: wecodeImage
      },
      {
        title: "OpenAI Leadership Exchange",
        image: openaiImage
      }
    ]
  };

  // Find the HawkHacks item and position the arrow next to it
  const [showHackathonSet, setShowHackathonSet] = useState(1); // 1 for first set, 2 for second set
  const hackathonsSectionRef = useRef(null);
  const hawkHacksRef = useRef(null);

  // Function to handle hackathon carousel transition
  const toggleHackathonSet = () => {
    // Add transition class to the hackathons section
    if (hackathonsSectionRef.current) {
      hackathonsSectionRef.current.classList.add('sliding');
      
      // After animation completes, switch the hackathon set
      setTimeout(() => {
        setShowHackathonSet(prev => prev === 1 ? 2 : 1);
        
        // Remove the transition class after a brief delay
        setTimeout(() => {
          if (hackathonsSectionRef.current) {
            hackathonsSectionRef.current.classList.remove('sliding');
          }
        }, 50);
      }, 500); // Match this with your CSS transition duration
    }
  };

  // Add click handler to the HawkHacks item to trigger the carousel
  useEffect(() => {
    if (hawkHacksRef.current) {
      hawkHacksRef.current.addEventListener('click', toggleHackathonSet);
    }
    
    return () => {
      if (hawkHacksRef.current) {
        hawkHacksRef.current.removeEventListener('click', toggleHackathonSet);
      }
    };
  }, []);

  return (
    <div className="professional">
      <div className="sections-container">
        {Object.entries(sections).map(([sectionName, items], index) => {
          // Skip rendering hackathons2 as a separate section
          if (sectionName === 'hackathons2') return null;
          
          // For hackathons section, conditionally show the current set
          const displayItems = sectionName === 'hackathons' 
            ? (showHackathonSet === 1 ? sections.hackathons : sections.hackathons2)
            : items;
          
          return (
            <section 
              key={sectionName} 
              className={`section ${sectionName}-section ${sectionName === 'hackathons' || sectionName === 'conferences' ? 'compact-section' : ''}`}
              ref={sectionName === 'hackathons' ? hackathonsSectionRef : null}
            >
              <h2>{sectionName === 'hackathons' ? 'Featured Hackathons' : sectionName.charAt(0).toUpperCase() + sectionName.slice(1)}</h2>
              <div className="items-grid">
                {displayItems.map((item, itemIndex) => (
                  <div 
                    key={itemIndex} 
                    className="item"
                    ref={sectionName === 'hackathons' && item.title === 'HawkHacks' ? hawkHacksRef : null}
                    data-title={item.title}
                    style={sectionName === 'hackathons' && item.title === 'HawkHacks' ? {cursor: 'pointer'} : {}}
                  >
                    {item.image ? (
                      <div className="company-image-container">
                        <img 
                          src={item.image}
                          alt={item.title} 
                          className="company-image"
                          style={{ 
                            width: '100%', 
                            height: '100%', 
                            objectFit: 'cover',
                            objectPosition: 'center'
                          }}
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
          );
        })}
      </div>
      
      {/* Removed the arrow element completely */}
    </div>
  );
};

export default Professional; 