import "./Hero.css";
import heroBg from "../assets/images/hero-bg.jpeg";

import dots from "../assets/images/dots.png";

const Hero = () => {
  return (
    <section className="hero">
      {/* Background Image */}
      <img src={heroBg} alt="background" className="hero-bg" />

      {/* Dots Pattern */}
      <img src={dots} alt="dots" className="hero-dots" />

      {/* Content */}
      <div className="hero-content">
        <h1>
          We Build <span>Digital</span> Experiences
        </h1>
        <p>
          Creative agency crafting modern websites and powerful brands.
        </p>
        <button className="hero-btn">Get Started</button>
      </div>
    </section>
  );
};

export default Hero;