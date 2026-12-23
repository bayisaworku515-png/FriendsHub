
import { useState } from "react";
import "./Register.css";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

function Register() {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Track focused fields
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleFullName = (e) => {
    const value = e.target.value;

    if (/^[A-Za-z ]*$/.test(value)) {
      setFullName(value);
    }
  };

  const handleUsername = (e) => {
    const value = e.target.value;

    if (/^[A-Za-z0-9_]*$/.test(value)) {
      setUsername(value);
    }
  };

  // Allow valid email characters while typing
  const handleEmail = (e) => {
    const value = e.target.value;

    const emailCharacters =
      /^[A-Za-z0-9._%+-]*(@[A-Za-z0-9.-]*)?$/;

    if (emailCharacters.test(value) && value.length <= 254) {
      setEmail(value);
    }
  };

  // Check complete email format
  const emailIsValid =
    email.length >= 8 &&
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);

  // Password requirements
  const passwordRules = {
    minLength: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const passwordIsValid = Object.values(passwordRules).every(Boolean);

  // Confirm password
  const passwordsMatch =
    confirmPassword === "" || password === confirmPassword;

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!emailIsValid) {
      alert("Please enter a valid email with at least 8 characters.");
      return;
    }

    if (!passwordIsValid) {
      alert("Please meet all password requirements.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("All validations passed!");

    // Reset all form fields
    setFullName("");
    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

    // Hide passwords
    setShowPassword(false);
    setShowConfirmPassword(false);

    // Reset focus states
    setEmailFocused(false);
    setPasswordFocused(false);
  };

  // Reusable red/green requirement style
  const requirementStyle = (passed) => ({
    color: passed ? "green" : "red",
    fontSize: "13px",
    margin: "4px 0",
  });

  return (
    <section className="register-page">
      <div className="register-brand">
        <img
          src="/FriendsHub/src/assets/logos/logo.jpg"
          alt="FriendsHub Logo"
        />

        <h1>Join FriendsHub</h1>
        <p>Connect. Share. Create Memories.</p>
      </div>

      <div className="register-form-container">
        <h2>Create Your Account</h2>
        <p className="register-subtitle">
          Join our community and stay connected.
        </p>

        <form className="register-form" onSubmit={handleSubmit}>
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            placeholder="Enter your full name"
            value={fullName}
            onChange={handleFullName}
            required
            minLength={2}
            maxLength={50}
          />

          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            placeholder="Choose a username"
            value={username}
            onChange={handleUsername}
            required
            minLength={3}
            maxLength={20}
          />

          <label htmlFor="email">Email Address</label>
          <input
            type="text"
            id="email"
            placeholder="Enter your email"
            value={email}
            onChange={handleEmail}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
            required
            maxLength={254}
            autoComplete="email"
          />

          {emailFocused && (
            <>
              <p style={requirementStyle(email.length >= 8)}>
                {email.length}/8 characters minimum
              </p>

              <p style={requirementStyle(emailIsValid)}>
                {emailIsValid
                  ? "✓ Valid email format"
                  : "✗ Enter a valid email (example@gmail.com)"}
              </p>
            </>
          )}

          <label htmlFor="password">Password</label>

          <div className="password-input-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              required
              minLength={8}
              maxLength={64}
              autoComplete="new-password"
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

          {passwordFocused && (
            <div className="password-requirements">
              <p style={requirementStyle(passwordRules.minLength)}>
                {passwordRules.minLength ? "✓" : "✗"} At least 8 characters
              </p>

              <p style={requirementStyle(passwordRules.uppercase)}>
                {passwordRules.uppercase ? "✓" : "✗"} One uppercase letter (A-Z)
              </p>

              <p style={requirementStyle(passwordRules.lowercase)}>
                {passwordRules.lowercase ? "✓" : "✗"} One lowercase letter (a-z)
              </p>

              <p style={requirementStyle(passwordRules.number)}>
                {passwordRules.number ? "✓" : "✗"} One number (0-9)
              </p>

              <p style={requirementStyle(passwordRules.special)}>
                {passwordRules.special ? "✓" : "✗"} One special character (!@#$...)
              </p>
            </div>
          )}

          <label htmlFor="confirmPassword">Confirm Password</label>

          <div className="password-input-wrapper">
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              aria-invalid={!passwordsMatch}
              autoComplete="new-password"
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {!passwordsMatch && (
            <p className="confirm-password-error">
              Passwords do not match.
            </p>
          )}

          {confirmPassword !== "" && passwordsMatch && (
            <p style={requirementStyle(true)}>
              ✓ Passwords match
            </p>
          )}

          <button type="submit" className="register-submit">
            Create Account
          </button>
        </form>

        <p className="register-login">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
}

export default Register;
