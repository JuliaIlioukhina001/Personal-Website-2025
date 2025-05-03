import React from 'react';
import Carousel from '../components/Carousel';
import './Professional.css';

const Professional = () => {
  const internships = [
    {
      title: "Faire - Software Engineering (2023)",
      description: "Recommendation System Feature, Latency Reductions, Impression/Content Providers, SDUI",
      image: "https://placehold.co/600x400?text=Faire"
    },
    {
      title: "Johnson & Johnson - Data + Backend (2024)",
      description: "Backend for Snowflake data updating app, Recon frameworks for data ingestion, ML",
      image: "https://placehold.co/600x400?text=J%26J"
    }
  ];

  const projects = [
    {
      title: "AWS Cloud Club Founder",
      description: "First one in North America, 400+ members",
      image: "https://placehold.co/600x400?text=AWS+Club"
    },
    {
      title: "CFR Poker Optimization",
      description: "Recursive optimization, Nash equilibrium",
      image: "https://placehold.co/600x400?text=Poker"
    },
    {
      title: "RayTracer",
      description: "Simulating light rays for image rendering",
      image: "https://placehold.co/600x400?text=RayTracer"
    }
  ];

  const hackathons = [
    {
      title: "Technovax (WINNER)",
      description: "Gamified stock investments",
      image: "https://placehold.co/600x400?text=Technovax"
    },
    {
      title: "Hack MIT",
      description: "Mood adaptive VR environment",
      image: "https://placehold.co/600x400?text=HackMIT"
    },
    {
      title: "SheHacks (WINNER)",
      description: "Squid Games for studying",
      image: "https://placehold.co/600x400?text=SheHacks"
    }
  ];

  return (
    <div className="professional">
      <section className="section internships">
        <h2>Internships</h2>
        <Carousel items={internships} />
      </section>

      <section className="section projects">
        <h2>Projects</h2>
        <Carousel items={projects} />
      </section>

      <section className="section hackathons">
        <h2>Hackathons</h2>
        <Carousel items={hackathons} />
      </section>
    </div>
  );
};

export default Professional; 