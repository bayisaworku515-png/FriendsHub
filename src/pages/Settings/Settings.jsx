
import { useState } from "react";
import "./Settings.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

function Settings() {
  const savedSettings = JSON.parse(
    localStorage.getItem("friendsHubSettings") || "null"
  );

  const [formData, setFormData] = useState(
    savedSettings || {
      fullName: "Bayisa Worku",
      username: "bayisaworku",
      email: "bayisa@example.com",
    }
  );

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "friendsHubSettings",
      JSON.stringify(formData)
    );

    setMessage("Settings saved successfully!");
  };

  const handleCancel = () => {
    const saved = JSON.parse(
      localStorage.getItem("friendsHubSettings") || "null"
    );

    setFormData(
      saved || {
        fullName: "Bayisa Worku",
        username: "bayisaworku",
        email: "bayisa@example.com",
      }
    );

    setMessage("");
  };

  return (
    <>
      <Header />
      <main className="settings-page">
      <div className="settings-container">
        <header className="settings-header">
          <h1>Account Settings</h1>
          <p>Manage your basic account information.</p>
        </header>

        <form className="settings-form" onSubmit={handleSave}>
          <div className="settings-field">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="settings-field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="settings-field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {message && (
            <p className="settings-message">{message}</p>
          )}

          <div className="settings-actions">
            <button type="submit" className="settings-save">
              Save Changes
            </button>

            <button
              type="button"
              className="settings-cancel"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
      </main>
      <Footer />
    </>
  );
}

export default Settings;
