const STORAGE_KEY = "friendsHubNotifications";

const notifyUpdate = () => {
  window.dispatchEvent(
    new Event("friendshub-notifications-updated")
  );
};

export const getNotifications = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveNotification = (notification) => {
  const notifications = getNotifications();

  const newNotification = {
    id: Date.now(),
    read: false,
    createdAt: new Date().toISOString(),
    ...notification,
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([newNotification, ...notifications])
  );

  notifyUpdate();
};

export const markNotificationAsRead = (notificationId) => {
  const updated = getNotifications().map((notification) =>
    notification.id === notificationId
      ? { ...notification, read: true }
      : notification
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  notifyUpdate();
};

export const markAllNotificationsAsRead = () => {
  const updated = getNotifications().map((notification) => ({
    ...notification,
    read: true,
  }));

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  notifyUpdate();
};

export const deleteNotification = (notificationId) => {
  const updated = getNotifications().filter(
    (notification) => notification.id !== notificationId
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  notifyUpdate();
};

export const clearAllNotifications = () => {
  localStorage.removeItem(STORAGE_KEY);
  notifyUpdate();
};
