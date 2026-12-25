import "./HeroSection.css";
import assets from "../../assets/assets";
import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowRight,
} from "react-icons/fa";
export default function HeroSection() {
  return (
    <section id="home" className="hero">
      <img
        src={assets.DPprofile}
        alt="Durga Prasad Pilli"
        fetchPriority="high"
      />
      <h1>Durga Prasad Pilli</h1>
      <p className="hero-role">
        <span>MERN Stack Developer</span>
        <span>.NET &amp; Angular Developer</span>
        <span>UI/UX Designer</span>
      </p>
      <p className="hero-summary">
        Building functional &amp; beautiful web experiences
      </p>
      <div className="hero-actions">
        <Link to="/projects">
          View projects <FaArrowRight />
        </Link>
        <a href={assets.Resume} target="_blank" rel="noreferrer">
          Resume
        </a>
      </div>
      <div className="hero-social">
        <a href="https://github.com/Durgaprasad09102003" aria-label="GitHub">
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/durga-prasad-pilli-a1056329b/"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://www.instagram.com/durgaprasad.jp"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
      </div>
    </section>
  );
}
