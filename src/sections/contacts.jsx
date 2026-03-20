import React from "react";
import "./contacts.css";


const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      {/* Floating Glassmorphism Elements */}
      <div className="contact-glass-1"></div>
      <div className="contact-glass-2"></div>
      <div className="contact-glass-3"></div>
      
      <h2 className="contact-title">Contact Me</h2>

      <p className="contact-subtitle">
        Feel free to reach out for collaborations, opportunities, or just a chat!
      </p>

      <div className="contact-container">
        <div className="contact-card email">
          <div className="contact-icon">📧</div>
          <h3>Email</h3>
          <a href="mailto:purvamehta2007@gmail.com">
            purvamehta2007@gmail.com
          </a>
        </div>

        <div className="contact-card linkedin">
          <div className="contact-icon">💼</div>
          <h3>LinkedIn</h3>
          
            <a href="https://www.linkedin.com/in/purva-mehta-670b53375/" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/purva-mehta
          </a>
        </div>

        <div className="contact-card github">
          <div className="contact-icon">💻</div>
          <h3>GitHub</h3>
          
            <a href="https://github.com/purvamehta2007" target="_blank" rel="noopener noreferrer">
            github.com/purvamehta2007
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;