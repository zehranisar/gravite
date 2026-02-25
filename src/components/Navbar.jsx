import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          Gravité
        </Link>
      </div>

      <ul className="nav-center">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/why-us">Why Us</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>Case Studies</li>
        <li>Blog</li>
      </ul>

      <div className="nav-right">
        <button className="contact-btn">Contact Us</button>
        <span className="phone">+92-301-4075313</span>
      </div>
    </nav>
  );
};

export default Navbar;