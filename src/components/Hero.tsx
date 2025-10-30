import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="hero" id="home">
      <div className="container">
        <h1>Welcome to BasicReact</h1>
        <p>
          A beautiful, modern React application deployed on GitHub Pages.
          Built with love and ready to scale!
        </p>
        <a href="#features" className="cta-button">
          Explore Features
        </a>
      </div>
    </section>
  );
};

export default Hero;