import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Send,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import {
  getMessages,
  saveMessage,
  markConversationAsRead,
} from "../../utils/messages";

import "./Messages.css";

function Messages() {
  const [friends, setFriends] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("friendsHubFriends"));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [messages, setMessages] = useState(getMessages);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [messageText, setMessageText] = useState("");

  useEffect(() => {
    const updateMessages = () => setMessages(getMessages());

    window.addEventListener("friendshub-messages-updated", updateMessages);
    window.addEventListener("storage", updateMessages);

    return () => {
      window.removeEventListener(
        "friendshub-messages-updated",
        updateMessages
      );
      window.removeEventListener("storage", updateMessages);
    };
  }, []);

  useEffect(() => {
    const updateFriends = () => {
      try {
        const saved = JSON.parse(localStorage.getItem("friendsHubFriends"));
        setFriends(Array.isArray(saved) ? saved : []);
      } catch {
        setFriends([]);
      }
    };

    window.addEventListener("storage", updateFriends);

    return () => window.removeEventListener("storage", updateFriends);
  }, []);

  const filteredFriends = useMemo(
    () =>
      friends.filter((friend) =>
        friend.name.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [friends, searchTerm]
  );

  const conversationMessages = useMemo(() => {
    if (!selectedFriend) return [];

    return messages.filter(
      (message) => message.friendUsername === selectedFriend.username
    );
  }, [messages, selectedFriend]);

  const selectConversation = (friend) => {
    setSelectedFriend(friend);

    const updated = getMessages().map((message) =>
      message.friendUsername === friend.username
        ? { ...message, read: true }
        : message
    );

    localStorage.setItem("friendsHubMessages", JSON.stringify(updated));
    markConversationAsRead(friend.username);
    setMessages(getMessages());
  };

  const handleSendMessage = (event) => {
    event.preventDefault();

    const content = messageText.trim();

    if (!content || !selectedFriend) return;

    saveMessage({
      friendUsername: selectedFriend.username,
      friendName: selectedFriend.name,
      senderUsername: "you",
      senderName: "You",
      content,
      read: true,
    });

    setMessages(getMessages());
    setMessageText("");
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleString([], {
      hour: "2-digit",
      minute: "2-digit",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <>
      <Header />

      <main className="messages-page">
        <div className="messages-container">
          <div className="messages-heading">
            <div>
              <span className="messages-eyebrow">STAY CONNECTED</span>
              <h1>Messages</h1>
              <p>Continue conversations with your friends.</p>
            </div>
          </div>

          <section className="messages-layout">
            <aside className={`messages-sidebar ${selectedFriend ? "mobile-hidden" : ""}`}>
              <div className="messages-sidebar-header">
                <h2>Conversations</h2>
                <span>{friends.length}</span>
              </div>

              <div className="messages-search">
                <Search size={18} />
                <input
                  type="search"
                  placeholder="Search friends..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>

              <div className="conversation-list">
                {filteredFriends.length === 0 ? (
                  <div className="messages-empty-list">
                    <MessageCircle size={30} />
                    <p>
                      {friends.length === 0
                        ? "Add friends to start a conversation."
                        : "No friends found."}
                    </p>
                  </div>
                ) : (
                  filteredFriends.map((friend) => {
                    const friendMessages = messages.filter(
                      (message) =>
                        message.friendUsername === friend.username
                    );

                    const lastMessage = friendMessages.at(-1);

                    return (
                      <button
                        type="button"
                        className={`conversation-item ${
                          selectedFriend?.username === friend.username
                            ? "active"
                            : ""
                        }`}
                        key={friend.id}
                        onClick={() => selectConversation(friend)}
                      >
                        <span className="conversation-avatar">
                          {friend.initials}
                        </span>

                        <span className="conversation-details">
                          <strong>{friend.name}</strong>
                          <small>
                            {lastMessage
                              ? lastMessage.content
                              : "Start a conversation"}
                          </small>
                        </span>

                        {friendMessages.some(
                          (message) =>
                            message.senderUsername === friend.username &&
                            !message.read
                        ) && <span className="unread-dot" />}
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            <div className={`chat-panel ${!selectedFriend ? "mobile-hidden" : ""}`}>
              {!selectedFriend ? (
                <div className="chat-welcome">
                  <div className="chat-welcome-icon">
                    <MessageCircle size={42} />
                  </div>
                  <h2>Your conversations</h2>
                  <p>Select a friend to open your conversation.</p>
                </div>
              ) : (
                <>
                  <div className="chat-header">
                    <button
                      type="button"
                      className="chat-back-button"
                      onClick={() => setSelectedFriend(null)}
                      aria-label="Back to conversations"
                    >
                      <ArrowLeft size={20} />
                    </button>

                    <span className="conversation-avatar">
                      {selectedFriend.initials}
                    </span>

                    <div>
                      <h2>{selectedFriend.name}</h2>
                      <p>@{selectedFriend.username}</p>
                    </div>
                  </div>

                  <div className="chat-messages">
                    {conversationMessages.length === 0 ? (
                      <div className="chat-empty">
                        <MessageCircle size={32} />
                        <h3>No messages yet</h3>
                        <p>Send a message to start this conversation.</p>
                      </div>
                    ) : (
                      conversationMessages.map((message) => (
                        <div
                          className={`message-row ${
                            message.senderUsername === "you"
                              ? "message-own"
                              : "message-other"
                          }`}
                          key={message.id}
                        >
                          <div className="message-bubble">
                            <p>{message.content}</p>
                            <time>{formatTime(message.createdAt)}</time>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <form
                    className="message-composer"
                    onSubmit={handleSendMessage}
                  >
                    <input
                      type="text"
                      placeholder="Write a message..."
                      value={messageText}
                      onChange={(event) => setMessageText(event.target.value)}
                      aria-label="Write a message"
                    />

                    <button
                      type="submit"
                      disabled={!messageText.trim()}
                      aria-label="Send message"
                    >
                      <Send size={18} />
                      <span>Send</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Messages;
