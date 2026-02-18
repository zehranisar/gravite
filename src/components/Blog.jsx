import "./Blog.css";

const Blog = () => {
  return (
    <section className="blog">
      <h2>Insights</h2>

      <div className="blog-grid">
        <div className="blog-card">
          <span>Design</span>
          <h3>How great UX drives growth</h3>
        </div>

        <div className="blog-card">
          <span>Engineering</span>
          <h3>Building scalable products</h3>
        </div>

        <div className="blog-card">
          <span>AI</span>
          <h3>Where AI fits in modern startups</h3>
        </div>
      </div>
    </section>
  );
};

export default Blog;
