import { CiFacebook, CiLinkedin } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";
import { FiGithub, FiMail } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./styles/footer.css";

function Footer() {
  return (
    <footer className="footer section-container">
      <div className="footer-socials" aria-label="Social links">
        <Link to="/contact" aria-label="Contact">
          <span>✉</span>
        </Link>
        <a href="mailto:obaid.kt6@gmail.com" aria-label="Email">
          <FiMail />
        </a>
        <a
          href="https://wa.me/918416919296"
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
        >
          <FaWhatsapp />
        </a>
        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FiGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/ubaid-azmi/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BHSJHefrYTSyPc4ZLglSa5Q%3D%3D"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <CiLinkedin />
        </a>
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
        >
          <CiFacebook />
        </a>
      </div>
      <p>© 2026 Ubaid. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
