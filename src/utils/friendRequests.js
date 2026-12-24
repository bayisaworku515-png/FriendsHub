const STORAGE_KEY = "friendsHubFriendRequests";

export const getFriendRequests = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveFriendRequest = (user) => {
  const requests = getFriendRequests();

  const alreadyExists = requests.some(
    (request) =>
      request.username === user.username &&
      request.direction === "sent" &&
      request.status === "pending"
  );

  if (alreadyExists) return null;

  const newRequest = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    ...user,
    direction: "sent",
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...requests, newRequest])
  );

  window.dispatchEvent(new Event("friendshub-friend-requests-updated"));

  return newRequest;
};

export const updateFriendRequest = (requestId, updates) => {
  const updated = getFriendRequests().map((request) =>
    request.id === requestId
      ? { ...request, ...updates }
      : request
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  window.dispatchEvent(new Event("friendshub-friend-requests-updated"));

  return updated;
};

export const removeFriendRequest = (requestId) => {
  const updated = getFriendRequests().filter(
    (request) => request.id !== requestId
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  window.dispatchEvent(new Event("friendshub-friend-requests-updated"));
};
