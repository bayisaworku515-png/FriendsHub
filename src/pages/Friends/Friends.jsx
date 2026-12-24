import { useEffect, useState } from "react";
import "./Friends.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { saveNotification } from "../../utils/notifications";
import {
  getFriendRequests,
  saveFriendRequest,
  updateFriendRequest,
  removeFriendRequest,
} from "../../utils/friendRequests";

const sampleUsers = [
  {
    id: 1,
    name: "Abel Bekele",
    username: "abelbekele",
    role: "Frontend Developer",
    location: "Addis Ababa, Ethiopia",
    initials: "AB",
  },
  {
    id: 2,
    name: "Sara Mohammed",
    username: "saramohammed",
    role: "UI/UX Designer",
    location: "Dire Dawa, Ethiopia",
    initials: "SM",
  },
  {
    id: 3,
    name: "Daniel Tadesse",
    username: "danieltadesse",
    role: "Computer Science Student",
    location: "Haramaya, Ethiopia",
    initials: "DT",
  },
  {
    id: 4,
    name: "Hana Girma",
    username: "hanagirma",
    role: "Software Developer",
    location: "Adama, Ethiopia",
    initials: "HG",
  },
];

function Friends() {
  const [friends, setFriends] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("friendsHubFriends")) || [];
    } catch {
      return [];
    }
  });

  const [requests, setRequests] = useState(getFriendRequests);

  useEffect(() => {
    localStorage.setItem("friendsHubFriends", JSON.stringify(friends));
  }, [friends]);

  useEffect(() => {
    const refreshRequests = () => setRequests(getFriendRequests());

    window.addEventListener(
      "friendshub-friend-requests-updated",
      refreshRequests
    );
    window.addEventListener("storage", refreshRequests);

    return () => {
      window.removeEventListener(
        "friendshub-friend-requests-updated",
        refreshRequests
      );
      window.removeEventListener("storage", refreshRequests);
    };
  }, []);

  const incomingRequests = requests.filter(
    (request) =>
      request.direction === "received" && request.status === "pending"
  );

  const sentRequests = requests.filter(
    (request) =>
      request.direction === "sent" && request.status === "pending"
  );

  const isFriend = (user) =>
    friends.some(
      (friend) =>
        friend.id === user.id || friend.username === user.username
    );

  const getSentRequest = (user) =>
    sentRequests.find(
      (request) => request.username === user.username
    );

  const sendRequest = (user) => {
    if (isFriend(user)) return;

    saveFriendRequest(user);
    setRequests(getFriendRequests());
  };

  const cancelRequest = (requestId) => {
    removeFriendRequest(requestId);
    setRequests(getFriendRequests());
  };

  const acceptRequest = (request) => {
    setFriends((previousFriends) => {
      const alreadyFriend = previousFriends.some(
        (friend) =>
          friend.id === request.id ||
          friend.username === request.username
      );

      return alreadyFriend
        ? previousFriends
        : [...previousFriends, request];
    });

    updateFriendRequest(request.id, {
      status: "accepted",
      respondedAt: new Date().toISOString(),
    });

    saveNotification({
      type: "friend",
      message: `You accepted ${request.name}'s friend request.`,
    });

    setRequests(getFriendRequests());
  };

  const rejectRequest = (requestId) => {
    updateFriendRequest(requestId, {
      status: "rejected",
      respondedAt: new Date().toISOString(),
    });

    setRequests(getFriendRequests());
  };

  const removeFriend = (userId) => {
    setFriends((previousFriends) =>
      previousFriends.filter((friend) => friend.id !== userId)
    );
  };

  return (
    <>
      <Header />

      <div className="friends-page">
        <h1>Friends & Connections</h1>
        <p>Connect with people and grow your network.</p>

        <section className="friends-section">
          <h2>Incoming Requests ({incomingRequests.length})</h2>

          {incomingRequests.length === 0 ? (
            <p className="friends-empty">No pending friend requests.</p>
          ) : (
            <div className="friends-grid">
              {incomingRequests.map((request) => (
                <article className="friend-card" key={request.id}>
                  <div className="friend-avatar">{request.initials}</div>
                  <h3>{request.name}</h3>
                  <p className="friend-username">@{request.username}</p>
                  <p>{request.role}</p>

                  <button
                    className="add-friend-btn"
                    onClick={() => acceptRequest(request)}
                  >
                    Accept
                  </button>

                  <button
                    className="remove-friend-btn"
                    onClick={() => rejectRequest(request.id)}
                  >
                    Reject
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="friends-section">
          <h2>Sent Requests ({sentRequests.length})</h2>

          {sentRequests.length === 0 ? (
            <p className="friends-empty">You haven't sent any requests.</p>
          ) : (
            <div className="friends-grid">
              {sentRequests.map((request) => (
                <article className="friend-card" key={request.id}>
                  <div className="friend-avatar">{request.initials}</div>
                  <h3>{request.name}</h3>
                  <p className="friend-username">@{request.username}</p>
                  <p>{request.role}</p>

                  <button
                    className="remove-friend-btn"
                    onClick={() => cancelRequest(request.id)}
                  >
                    Cancel Request
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="friends-section">
          <h2>People You May Know</h2>

          <div className="friends-grid">
            {sampleUsers.map((user) => {
              const friend = isFriend(user);
              const sentRequest = getSentRequest(user);

              return (
                <article className="friend-card" key={user.id}>
                  <div className="friend-avatar">{user.initials}</div>
                  <h3>{user.name}</h3>
                  <p className="friend-username">@{user.username}</p>
                  <p>{user.role}</p>
                  <p className="friend-location">{user.location}</p>

                  {friend ? (
                    <button
                      className="remove-friend-btn"
                      onClick={() => removeFriend(user.id)}
                    >
                      Remove Friend
                    </button>
                  ) : sentRequest ? (
                    <button
                      className="remove-friend-btn"
                      onClick={() => cancelRequest(sentRequest.id)}
                    >
                      Cancel Request
                    </button>
                  ) : (
                    <button
                      className="add-friend-btn"
                      onClick={() => sendRequest(user)}
                    >
                      Send Friend Request
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="friends-section">
          <h2>My Friends ({friends.length})</h2>

          {friends.length === 0 ? (
            <p className="friends-empty">
              You haven't added any friends yet.
            </p>
          ) : (
            <div className="friends-grid">
              {friends.map((friend) => (
                <article className="friend-card" key={friend.id}>
                  <div className="friend-avatar">{friend.initials}</div>
                  <h3>{friend.name}</h3>
                  <p className="friend-username">@{friend.username}</p>
                  <p>{friend.role}</p>

                  <button
                    className="remove-friend-btn"
                    onClick={() => removeFriend(friend.id)}
                  >
                    Remove Friend
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Friends;
