import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h4>IT Multi Technical & Training Institute</h4>
          <p>Web development, IT training, and technical services.</p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/projects">Projects</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <p>Kathmandu, Nepal</p>
          <p>info@yourcompany.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 IT Multi Technical & Training Institute Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;