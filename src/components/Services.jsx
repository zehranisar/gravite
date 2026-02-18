import "./Services.css";

const Services = () => {
  return (
    <section className="services">
      <div className="services-header">
        <h2>What we do</h2>
        <p>
          We partner with teams to design, build and scale digital products
          with speed and clarity.
        </p>
      </div>

      <div className="services-grid">
        <div className="service-card">
          <h3>Product Design</h3>
          <p>
            UX, UI and product strategy focused on clarity, usability
            and business impact.
          </p>
        </div>

        <div className="service-card">
          <h3>Web Development</h3>
          <p>
            Modern, scalable and high-performance web applications
            built with best practices.
          </p>
        </div>

        <div className="service-card">
          <h3>Growth & Automation</h3>
          <p>
            AI-powered workflows and systems to help teams grow
            faster and smarter.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
