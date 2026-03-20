import React from "react";
import "./experience.css";


const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      {/* Floating Glassmorphism Elements */}
      <div className="experience-glass-1"></div>
      <div className="experience-glass-2"></div>
      <div className="experience-glass-3"></div>
      
      <h2 className="experience-title">Experience & Involvement</h2>

      <div className="experience-container">

        {/* Assetemerkle */}
        <div className="experience-card">
          <h3>Tech Coordinator — Assetemerkle</h3>
          <span className="experience-duration">2025 – Present</span>
          <p>
            Responsible for managing and maintaining the official website.
            Contributed to sponsorship outreach and coordination.
            Hosted and managed a speaker session during <strong>Web3 Week</strong>,
            ensuring smooth execution and audience engagement.
          </p>
        </div>

        {/* Open Source */}
        <div className="experience-card">
          <h3>Open Source Contributor — GSSoC</h3>
          <span className="experience-duration">2025</span>
          <p>
            Contributed to an <strong>Emotion Detection</strong> project.
            Fixed webcam integration issues and implemented a
            <strong> YouTube search & recommendation feature</strong>
            that suggests music based on detected user emotions.
          </p>
        </div>

        <div className="experience-card">
          <h3>Open Source Contributor — OSCI</h3>
          <span className="experience-duration">2025</span>
          <p>
            Actively contributed to open-source projects, collaborating
            with developers and improving code quality through real-world contributions.
          </p>
        </div>

        {/* Societies */}
        <div className="experience-card">
          <h3>Society & Community Involvement</h3>
          <span className="experience-duration">Ongoing</span>
          <p>
            Active member of <strong>BHAV Society</strong> (Behold an Architect's View).
            Member of the <strong>Debate Society</strong> and <strong>GD Circle</strong>.
            Volunteered in IGDTUW's <strong>Asian Parliamentary Debate (APD)</strong>
            events, ensuring smooth functioning and logistics.
          </p>
        </div>

        {/* Shefi Season 15 scholar */}
        <div className="experience-card">
          <h3>Shefi Season 15 Scholar</h3>
          <span className="experience-duration">2025</span>
          <p>
            Recognized as a Shefi Season 15 scholar, demonstrating excellence in academic and extracurricular achievements.
          </p>
        </div>

        {/*part of google developers group IGDTUW */}
        <div className="experience-card">
          <h3>Google Developers Group IGDTUW Member</h3>
          <span className="experience-duration">2025</span>
          <p>
            part of the competitive programming circle and dsa with cpp circle
          </p>
        </div>

        {/*HACKATHONS*/}
        <div className="experience-card">
            <h3>Hackathon Participation</h3>
            <span className="experience-duration">2025</span>
            <p>
              Participated in multiple hackathons, including <strong>INNOVISION(IEEE NSUT), made it to the offline round and was one of the top 50 teams out of 500+ applications</strong> and <strong>Volkswagen hackathon, we made it to the second round where we were provided metorship by volkswagen experts and it was an enthrilling experience for me and my team</strong>,
              I collaborated with teams to build innovative solutions.
            </p>
        </div>

      </div>
    </section>
  );
};

export default Experience;