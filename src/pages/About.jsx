import "./About.css";

const About = () => {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <h1>We Build Brands That Move Forward</h1>
        <p>
          Gravité is a digital agency focused on strategy, creativity,
          and technology. We help brands grow through innovation and
          impactful digital experiences.
        </p>
      </section>

      {/* MISSION SECTION */}
      <section className="about-mission">
        <div className="mission-left">
          <h2>Our Mission</h2>
          <p>
            To empower ambitious brands with cutting-edge digital solutions
            that drive measurable growth and long-term success.
          </p>
        </div>

        <div className="mission-right">
          <h2>Our Vision</h2>
          <p>
            To become a globally recognized creative technology partner
            known for innovation, excellence, and results.
          </p>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="about-stats">
        <div className="stat-box">
          <h3>120+</h3>
          <p>Projects Delivered</p>
        </div>

        <div className="stat-box">
          <h3>50+</h3>
          <p>Global Clients</p>
        </div>

        <div className="stat-box">
          <h3>8+</h3>
          <p>Years Experience</p>
        </div>
      </section>

    </div>
  );
};

export default About;