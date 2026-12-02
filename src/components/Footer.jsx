import { CiFacebook, CiLinkedin } from "react-icons/ci";
import { Link } from "react-router-dom";
import "./styles/footer.css";

function Footer() {
  return (
    <footer className="footer section-container">
      <div className="footer-socials" aria-label="Social links">
        <Link to="/contact" aria-label="Contact"><span>✉</span></Link>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><CiLinkedin /></a>
        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><CiFacebook /></a>
      </div>
      <p>© 2026 Ubaid. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
