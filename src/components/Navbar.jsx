import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h1 className="logo">Gravité</h1>
      </div>

      <ul className="nav-center">
        <li>Solutions</li>
        <li>Company</li>
        <li>Case studies</li>
        <li>Blog</li>
        <li>Resources</li>
      </ul>

      <div className="nav-right">
        <button className="contact-btn">Contact Us</button>
        <span className="phone">+92-301-4075313</span>
      </div>
    </nav>
  );
};

export default Navbar;
