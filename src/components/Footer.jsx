import { FiTwitter } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer animate-fade-in delay-300">
      <div className="container footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>
              <span className="text-gradient">NextGen</span> Blog
            </h3>
            <p>Exploring the frontiers of design and engineering.</p>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h4>Social</h4>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiTwitter />
                Twitter
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
                Instagram
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub />
                GitHub
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} NextGen Blog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
