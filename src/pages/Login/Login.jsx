import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "./Login.css";

import logo from "../../assets/logos/logo.jpg";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Login interface is ready. Backend authentication is not connected yet.");
  };

  const handleSocialLogin = (provider) => {
    alert(`${provider} authentication will be connected later.`);
  };

  return (
    <section className="login-page">

      {/* BRAND SECTION */}
      <div className="login-brand">
        <img src={logo} alt="FriendsHub Logo" />

        <h1>FriendsHub</h1>

        <p>
          Friends Forever. Dreams Together.
        </p>

        <p className="login-brand-description">
          Connect with friends, share your moments,
          and grow your professional network.
        </p>
      </div>

      {/* LOGIN FORM SECTION */}
      <div className="login-form-container">

        <h2>Welcome Back!</h2>

        <p className="login-subtitle">
          Login to continue your FriendsHub journey.
        </p>

        <form className="login-form" onSubmit={handleSubmit}>

          <label htmlFor="username">
            Email or Username
          </label>

          <input
            id="username"
            type="text"
            placeholder="Enter your email or username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label htmlFor="password">
            Password
          </label>

          <div className="password-input-wrapper">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="login-options">

            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember Me
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>

          </div>

          <button type="submit" className="login-submit">
            Login
          </button>

        </form>

        <div className="login-divider">
          <span>OR CONTINUE WITH</span>
        </div>

        {/* SOCIAL LOGIN */}
        <div className="social-login">

          <button
            type="button"
            className="social-login-btn"
            onClick={() => handleSocialLogin("Google")}
          >
            <span className="google-icon">G</span>
            Google
          </button>

          <button
  type="button"
  className="social-login-btn"
  onClick={() => handleSocialLogin("GitHub")}
>
  <span className="social-text-icon">GH</span>
  GitHub
</button>

         <button
  type="button"
  className="social-login-btn"
  onClick={() => handleSocialLogin("LinkedIn")}
>
  <span className="social-text-icon">in</span>
  LinkedIn
</button>
        </div>

        <p className="login-register">
          Don't have an account?
          <Link to="/register"> Create Account</Link>
        </p>

      </div>
    </section>
  );
}

export default Login;