import React from "react";
import "./skills.css";

const Skills = () => {
  const frontendSkills = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"];
  const backendSkills = ["Node.js", "Express", "MongoDB", "SQL"];
  const tools = ["Git", "GitHub", "VS Code", "Figma"];

  return (
    <section className="skills-section" id="skills">
      {/* Floating Glassmorphism Elements */}
      <div className="skills-glass-1"></div>
      <div className="skills-glass-2"></div>
      <div className="skills-glass-3"></div>
      
      <h2 className="skills-title">Skills</h2>

      <div className="skills-container">
        {/* Frontend Skills */}
        {frontendSkills.map((skill, index) => (
          <div key={index} className="skill-badge frontend">
            {skill}
          </div>
        ))}
        
        {/* Backend Skills */}
        {backendSkills.map((skill, index) => (
          <div key={index} className="skill-badge backend">
            {skill}
          </div>
        ))}
        
        {/* Tools */}
        {tools.map((skill, index) => (
          <div key={index} className="skill-badge tools">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;