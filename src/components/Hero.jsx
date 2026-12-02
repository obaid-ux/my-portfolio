import { Link } from "react-router-dom";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import profile from "./assets/Profile.jpg";
import "./styles/hero.css";

function Hero() {
  return (
    <section className="hero section-container">
      <div className="hero-content">
        <span className="eyebrow">Welcome to my portfolio</span>
        <h1>
          Frontend <span>Developer</span>
        </h1>
        <p>
          I build responsive web applications with clean code, thoughtful UI,
          and a strong focus on performance and user experience.
        </p>
        <div className="hero-actions">
          <a
            className="button button-primary"
            href="/UBAID_Azmi.pdf"
            target="_blank"
            rel="noreferrer"
          >
            <FiDownload aria-hidden="true" /> Download CV
          </a>
          <Link className="button button-secondary" to="/projects">
            See My Work <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="hero-image-wrap">
        <img src={profile} alt="Portrait of Ubaid" />
      </div>
    </section>
  );
}

export default Hero;
