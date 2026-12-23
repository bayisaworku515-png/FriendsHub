
import { useState } from "react";
import "./Header.css";
import logo from "../../assets/logos/logo.jpg";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="container">

        {/* LOGO */}
        <div className="logo-wrapper">
          <img
            src={logo}
            alt="FriendsHub Logo"
            className="logo-image"
          />

          <h2 className="logo-text">
            Friends<span>Hub</span>
          </h2>
        </div>

        {/* HAMBURGER BUTTON */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* NAVIGATION */}
        <nav className={`navbar ${menuOpen ? "active" : ""}`}>
          <ul>
            <li>
              <a href="#home" onClick={closeMenu}>Home</a>
            </li>

            <li>
              <a href="#story" onClick={closeMenu}>About Us</a>
            </li>

            <li>
              <a href="#friends" onClick={closeMenu}>Friends</a>
            </li>

            <li>
              <a href="#moments" onClick={closeMenu}>Gallery</a>
            </li>

            <li>
              <a href="#contact" onClick={closeMenu}>Contact</a>
            </li>
          </ul>
<button
  className="join-btn"
  onClick={() => {
    closeMenu();
    document.getElementById("join")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }}
>
  Join Us
</button>
        </nav>

      </div>
    </header>
  );
}

export default Header;
