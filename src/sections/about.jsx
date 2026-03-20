import React from "react";
import "./about.css";

const About = () => {
  return (
    <section className="about-section" id="about">
      {/* Floating Glassmorphism Elements */}
      <div className="about-glass-1"></div>
      <div className="about-glass-2"></div>
      <div className="about-glass-3"></div>
      
      <h2 className="about-title">About Me</h2>

      <div className="about-content">
        <p>
          Hi! I'm <span>Purva</span>, a passionate developer who loves building
          clean, user-friendly web applications. I enjoy turning ideas into
          reality using code and constantly learning new technologies.
        </p>

        <p>
          I've worked on projects like a <span>Netflix Clone</span>, a
          <span> Quiz Game</span>, and a <span>Mini Akinator</span>, focusing on
          both frontend design and logic.
        </p>

        <p>
          Currently, I'm exploring React, JavaScript, and modern UI/UX while
          actively participating in tech events, hackathons, and debates.
        </p>
        
        {/* Optional: Add highlights showcasing your interests */}
        <div className="about-highlights">
          <div className="highlight-item">Frontend Developer</div>
          <div className="highlight-item">Hackathon Participant</div>
          <div className="highlight-item">Tech Enthusiast</div>
        </div>
      </div>
    </section>
  );
};

export default About;
