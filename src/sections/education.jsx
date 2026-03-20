import React from "react";
import "./education.css";

const Education = () => {
  return (
    <section className="education-section" id="education">
      {/* Floating Glassmorphism Elements */}
      <div className="education-glass-1"></div>
      <div className="education-glass-2"></div>
      <div className="education-glass-3"></div>
      
      <h2 className="education-title">Education</h2>
      
      <div className="education-container">
        <div className="education-card">
          <h3>Bachelor of Technology (B.Tech)</h3>
          <span className="education-duration">2025 – 2029</span>
          <p>
            <strong>Mechanical & Automation Engineering</strong><br />
            Indira Gandhi Delhi Technical University for Women (IGDTUW)
          </p>
        </div>
        
        <div className="education-card">
          <h3>AI & ML with Drone Technology</h3>
          <span className="education-duration">6 Months</span>
          <p>
            Masai School in collaboration with <strong>IIT Roorkee iHub</strong><br />
            Focused on Artificial Intelligence, Machine Learning, and Drone Applications
          </p>
        </div>
        
        <div className="education-card">
          <h3>Schooling</h3>
          <span className="education-duration">2011 – 2025</span>
          <p>
           <strong>Bal Bharati Public School</strong><br />
            Ganga Ram Hospital Marg, Rajinder Nagar, New Delhi
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;