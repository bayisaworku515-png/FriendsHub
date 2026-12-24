
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Header.css";
import logo from "../../assets/logos/logo.jpg";
import { getNotifications } from "../../utils/notifications";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(
    () => getNotifications().filter((item) => !item.read).length
  );

  useEffect(() => {
    const updateUnreadCount = () => {
      const unread = getNotifications().filter((item) => !item.read).length;
      setUnreadCount(unread);
    };

    window.addEventListener("storage", updateUnreadCount);
    window.addEventListener("friendshub-notifications-updated", updateUnreadCount);

    return () => {
      window.removeEventListener("storage", updateUnreadCount);
      window.removeEventListener("friendshub-notifications-updated", updateUnreadCount);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const isHomePage = location.pathname === "/";

  const handleLogout = () => {
    localStorage.removeItem("friendsHubLoggedIn");
    closeMenu();
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo-wrapper" onClick={closeMenu}>
          <img
            src={logo}
            alt="FriendsHub Logo"
            className="logo-image"
          />
          <h2 className="logo-text">
            Friends<span>Hub</span>
          </h2>
        </Link>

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

        <nav className={`navbar ${menuOpen ? "active" : ""}`}>
          {isHomePage ? (
            <>
              <ul>
                <li><a href="#home" onClick={closeMenu}>Home</a></li>
                <li><a href="#story" onClick={closeMenu}>About Us</a></li>
                <li><a href="#friends" onClick={closeMenu}>Friends</a></li>
                <li><a href="#moments" onClick={closeMenu}>Gallery</a></li>
                <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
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
            </>
          ) : (
            <ul>
              <li><Link to="/" onClick={closeMenu}>Home</Link></li>
              <li><Link to="/feed" onClick={closeMenu}>Feed</Link></li>
              <li><Link to="/friends" onClick={closeMenu}>Friends</Link></li>
              <li><Link to="/explore" onClick={closeMenu}>Explore</Link></li>
              <li><Link to="/search" onClick={closeMenu}>Search</Link></li>
              <li><Link to="/profile" onClick={closeMenu}>Profile</Link></li>
              <li><Link to="/messages" onClick={closeMenu}>Messages</Link></li>
              <li>
                <Link to="/notifications" onClick={closeMenu}>
                  Notifications
                  {unreadCount > 0 && (
                    <span className="notification-badge">
                      {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                  )}
                </Link>
              </li>
              <li><Link to="/settings" onClick={closeMenu}>Settings</Link></li>
            </ul>
          )}

          {localStorage.getItem("friendsHubLoggedIn") === "true" && (
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
