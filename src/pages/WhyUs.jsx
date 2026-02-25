import "./WhyUs.css";

const WhyUs = () => {
  return (
    <div className="whyus-page">

      {/* HERO SECTION */}
      <section className="whyus-hero">
        <h1>Why Gravité?</h1>
        <p>
          We don’t just build products — we build digital experiences 
          that create impact, growth, and long-term value.
        </p>
      </section>

      {/* FEATURES SECTION */}
      <section className="whyus-features">
        <div className="feature-card">
          <h3>Strategic Thinking</h3>
          <p>
            Every project starts with deep research and strategic clarity 
            to ensure meaningful business impact.
          </p>
        </div>

        <div className="feature-card">
          <h3>Design Excellence</h3>
          <p>
            Clean, modern, and conversion-focused UI/UX that elevates 
            brand perception.
          </p>
        </div>

        <div className="feature-card">
          <h3>Technology Driven</h3>
          <p>
            We use modern frameworks and scalable architecture 
            to future-proof your digital presence.
          </p>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="whyus-cta">
        <h2>Let’s Build Something Exceptional</h2>
        <button>Start Your Project</button>
      </section>

    </div>
  );
};

export default WhyUs;