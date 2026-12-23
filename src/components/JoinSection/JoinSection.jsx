
import "./JoinSection.css";
import { Link } from "react-router-dom";

function JoinSection() {
  return (
    <section className="join-section" id="join">
      <div className="join-overlay">
        <div className="join-content">
          <h2>Connect. Share. Create Memories.</h2>

          <p>
            Join FriendsHub and stay connected with the people
            who matter.
          </p>

          <div className="join-buttons">
            <Link to="/register" className="register-btn">
              Register
            </Link>

            <Link to="/login" className="login-btn">
              Login
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JoinSection;
