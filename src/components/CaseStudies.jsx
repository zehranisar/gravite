import "./CaseStudies.css";

const CaseStudies = () => {
  return (
    <section className="cases">
      <div className="cases-header">
        <h2>Case studies</h2>
        <p>See how we help companies grow with design & engineering.</p>
      </div>

      <div className="cases-grid">
        <div className="case-card">
          <span className="case-tag">Fintech</span>
          <h3>Scaling a digital banking platform</h3>
          <p>
            Built a high-performance product used by millions of customers
            worldwide.
          </p>
        </div>

        <div className="case-card">
          <span className="case-tag">SaaS</span>
          <h3>Designing a modern SaaS experience</h3>
          <p>
            Improved user engagement and conversions through UX redesign.
          </p>
        </div>

        <div className="case-card">
          <span className="case-tag">E-commerce</span>
          <h3>Rebuilding commerce infrastructure</h3>
          <p>
            Delivered a fast, scalable platform with seamless checkout.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
