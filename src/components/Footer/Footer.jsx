
import "./Footer.css";
import logo from "../../assets/logos/logo.jpg";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <img src={logo} alt="FriendsHub Logo" />

            <h2>
              Friends<span>Hub</span>
            </h2>
          </div>

          <p>Friends Forever. Dreams Together.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <Link to="/#home">Home</Link>
          <Link to="/#story">About Us</Link>
          <Link to="/#gallery">Gallery</Link>
          <a href="#contact">Contact</a>
        </div>

        {/* Follow Us */}
        <div className="footer-social">
          <h3>Follow Us</h3>

          <div className="social-icons">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="facebook"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="1" className="instagram-dot" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="youtube"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.5v-7l6 3.5z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="linkedin"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5.2 8.5H2V21h3.2zM3.6 3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM22 13.8c0-3.8-2-5.6-4.7-5.6a4 4 0 0 0-3.6 2V8.5h-3.2V21h3.2v-6.2c0-1.6.3-3.2 2.3-3.2s2 1.9 2 3.3V21h3.2z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-subscribe">
          <h3>Subscribe for Updates</h3>

          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Your email address"
              required
            />

            <button type="submit">Subscribe</button>
          </form>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© 2026 FriendsHub. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
