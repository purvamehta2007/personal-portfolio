import React from 'react';
import './hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      {/* Cyberpunk Icons */}
      <div className="cyber-icon cyber-1">⚡</div>
      <div className="cyber-icon cyber-2">🔮</div>
      <div className="cyber-icon cyber-3">💎</div>
      <div className="cyber-icon cyber-4">🚀</div>
      <div className="cyber-icon cyber-5">⭐</div>
      <div className="cyber-icon cyber-6">🌟</div>
      
      {/* Comets */}
      <div className="comet comet-1"></div>
      <div className="comet comet-2"></div>
      <div className="comet comet-3"></div>
      <div className="comet comet-4"></div>
      
      {/* Twinkling Stars */}
      <div className="star star-1"></div>
      <div className="star star-2"></div>
      <div className="star star-3"></div>
      <div className="star star-4"></div>
      <div className="star star-5"></div>
      <div className="star star-6"></div>
      <div className="star star-7"></div>
      <div className="star star-8"></div>
      <div className="star star-9"></div>
      <div className="star star-10"></div>
      
      {/* Neon Grid Lines */}
      <div className="grid-line grid-line-1"></div>
      <div className="grid-line grid-line-2"></div>
      <div className="grid-line grid-line-3"></div>
      
      <div className="hero-content">
        <div className="hero-photo">
          <img 
            src="https://res.cloudinary.com/deysvolet/image/upload/v1762848495/IMG20250704123946_2_emg7xs.jpg" 
            alt="Profile" 
          />
        </div>

        <div className="hero-text">
          {/* ✅ TYPING EFFECT APPLIED HERE */}
          <h1 className="typing-text">{` PURVA MEHTA `}</h1>

          <p>
            Aspiring Quant Developer • Kathak Dancer • Web3 Enthusiast • Tech Enthusiast • AI/ML Enthusiast  
            <br />
            Passionate developer crafting beautiful web experiences with modern technologies.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;

