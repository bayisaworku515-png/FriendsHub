const STORAGE_KEY = "friendsHubMessages";

export const getMessages = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveMessage = (message) => {
  const messages = getMessages();

  const newMessage = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    createdAt: new Date().toISOString(),
    read: false,
    ...message,
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...messages, newMessage])
  );

  window.dispatchEvent(new Event("friendshub-messages-updated"));

  return newMessage;
};

export const markConversationAsRead = (username) => {
  const updated = getMessages().map((message) =>
    message.senderUsername === username
      ? { ...message, read: true }
      : message
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event("friendshub-messages-updated"));
};

export const clearConversation = (username) => {
  const updated = getMessages().filter(
    (message) => message.friendUsername !== username
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event("friendshub-messages-updated"));
};
