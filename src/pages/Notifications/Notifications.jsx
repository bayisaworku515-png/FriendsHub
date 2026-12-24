import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Notifications.css";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  clearAllNotifications,
} from "../../utils/notifications";

function Notifications() {
  const [notifications, setNotifications] = useState(getNotifications);

  const refreshNotifications = () => {
    setNotifications(getNotifications());
  };

  const handleMarkAsRead = (id) => {
    markNotificationAsRead(id);
    refreshNotifications();
  };

  const handleMarkAllAsRead = () => {
    markAllNotificationsAsRead();
    refreshNotifications();
  };

  const handleDelete = (id) => {
    deleteNotification(id);
    refreshNotifications();
  };

  const handleClearAll = () => {
    clearAllNotifications();
    refreshNotifications();
  };

  useEffect(() => {
    const handleStorageChange = () => refreshNotifications();

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  return (
    <>
      <Header />

      <main className="notifications-page">
        <div className="notifications-container">
          <div className="notifications-heading">
            <div>
              <h1>Notifications</h1>
              <p>
                Stay updated with what's happening in your community.
              </p>
              <span className="notification-summary">
                {unreadCount} unread notifications
              </span>
            </div>

            <div className="notification-heading-actions">
              {unreadCount > 0 && (
                <button onClick={handleMarkAllAsRead}>
                  Mark All as Read
                </button>
              )}

              {notifications.length > 0 && (
                <button
                  className="clear-notifications-btn"
                  onClick={handleClearAll}
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          <section className="notifications-list">
            {notifications.length === 0 ? (
              <div className="notifications-empty">
                <div className="notification-empty-icon">🔔</div>
                <h2>No notifications yet</h2>
                <p>
                  When something happens in your community,
                  you'll see it here.
                </p>
                <Link to="/feed">Explore Feed</Link>
              </div>
            ) : (
              notifications.map((notification) => (
                <article
                  className={`notification-card ${
                    notification.read ? "read" : "unread"
                  }`}
                  key={notification.id}
                >
                  <div className="notification-icon">
                    {notification.type === "like"
                      ? "♥"
                      : notification.type === "comment"
                      ? "💬"
                      : notification.type === "friend"
                      ? "👤"
                      : "🔔"}
                  </div>

                  <div className="notification-content">
                    <p>{notification.message}</p>
                    <span>
                      {new Date(notification.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <div className="notification-actions">
                    {!notification.read && (
                      <button
                        onClick={() => handleMarkAsRead(notification.id)}
                      >
                        Mark Read
                      </button>
                    )}

                    <button
                      className="delete-notification-btn"
                      onClick={() => handleDelete(notification.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))
            )}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Notifications;
