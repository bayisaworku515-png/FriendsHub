
import "./Friends.css";
import { UsersRound } from "lucide-react";

function Friends() {
  return (
    <section className="friends" id="friends">
      <div className="friends-icon">
        <UsersRound />
      </div>

      <div className="friends-content">
        <h2>Our Friends</h2>

        <p>
          Friendship brings people together and
          makes every moment more meaningful.
        </p>

        <a href="#moments" className="friends-button">
          Meet Friends →
        </a>
      </div>
    </section>
  );
}

export default Friends;
