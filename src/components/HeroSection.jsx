import React from 'react';
import '../styles/HeroSection.css';

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="title-line">Light of the World</span>
          <span className="title-line">DONGGWANG CHURCH</span>
          <span className="title-line">International Ministry</span>
        </h1>

        <blockquote className="bible-quote">
          "Come to me, all you who are weary and burdened, and I will give you rest."
          <br />
          <span className="quote-reference">— Matthew 11:28</span>
        </blockquote>

        <p className="welcome-message">
          You are not alone in Korea.<br />
          We worship together, share life together, and grow together as one family in Christ.
        </p>
      </div>
    </section>
  );
}

export default HeroSection;
