
import { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";
import logo from "../../assets/logos/logo.jpg";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Password reset functionality will be connected to the backend later.");
  };

  return (
    <section className="forgot-page">
      <div className="forgot-brand">
        <img src={logo} alt="FriendsHub Logo" />

        <h1>FriendsHub</h1>

        <p>Friends Forever. Dreams Together.</p>

        <p className="forgot-brand-description">
          Stay connected with friends and your professional network.
        </p>
      </div>

      <div className="forgot-form-container">
        <h2>Forgot Password?</h2>

        <p className="forgot-subtitle">
          Enter your email address to reset your password.
        </p>

        <form className="forgot-form" onSubmit={handleSubmit}>
          <label htmlFor="forgot-email">Email Address</label>

          <input
            id="forgot-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" className="forgot-submit">
            Send Reset Link
          </button>
        </form>

        <p className="forgot-back">
          Remember your password?
          <Link to="/login"> Back to Login</Link>
        </p>
      </div>
    </section>
  );
}

export default ForgotPassword;
