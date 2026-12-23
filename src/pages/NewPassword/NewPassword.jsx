
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "./NewPassword.css";
import logo from "../../assets/logos/logo.jpg";

function NewPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordFocused, setPasswordFocused] = useState(false);
  const [confirmFocused, setConfirmFocused] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [message, setMessage] = useState("");

  // Password requirements (same as Register)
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

  // Same red/green requirement style as Register
  const requirementStyle = (passed) => ({
    color: passed ? "green" : "red",
    fontSize: "13px",
    margin: "4px 0",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (!passwordIsValid) {
      setMessage("Please meet all password requirements.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    setMessage(
      "All validations passed! Backend password reset is not connected yet."
    );
  };

  return (
    <section className="new-password-page">
      <div className="new-password-brand">
        <img src={logo} alt="FriendsHub Logo" />

        <h1>FriendsHub</h1>

        <p>Friends Forever. Dreams Together.</p>

        <p className="new-password-description">
          Create a strong password and keep your account secure.
        </p>
      </div>

      <div className="new-password-container">
        <h2>Create New Password</h2>

        <p className="new-password-subtitle">
          Choose a strong password for your FriendsHub account.
        </p>

        <form className="new-password-form" onSubmit={handleSubmit}>
          <label htmlFor="new-password">New Password</label>

          <div className="password-input-wrapper">
            <input
              id="new-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter new password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setMessage("");
              }}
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

          <label htmlFor="confirm-new-password">
            Confirm New Password
          </label>

          <div className="password-input-wrapper">
            <input
              id="confirm-new-password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setMessage("");
              }}
              onFocus={() => setConfirmFocused(true)}
              onBlur={() => setConfirmFocused(false)}
              required
              maxLength={64}
              autoComplete="new-password"
              aria-invalid={!passwordsMatch}
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
            >
              {showConfirmPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          </div>

          {confirmFocused && confirmPassword !== "" && (
            passwordsMatch ? (
              <p style={requirementStyle(true)}>✓ Passwords match</p>
            ) : (
              <p className="confirm-password-error">
                Passwords do not match.
              </p>
            )
          )}

          {message && (
            <p className="password-message" role="status">
              {message}
            </p>
          )}

          <button type="submit" className="new-password-submit">
            Reset Password
          </button>
        </form>

        <p className="new-password-back">
          Remember your password?
          <Link to="/login"> Back to Login</Link>
        </p>
      </div>
    </section>
  );
}

export default NewPassword;
