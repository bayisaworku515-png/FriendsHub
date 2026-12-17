
import "./Story.css";
import { BookOpen } from "lucide-react";

function Story() {
  return (
    <section className="story" id="story">
      <div className="story-icon">
        <BookOpen />
      </div>

      <div className="story-content">
        <h2>Our Story</h2>

        <p>
          It all started with a group of friends
          who believed in dreams, support and togetherness.
        </p>

        <a href="#about" className="story-button">
          Learn More →
        </a>
      </div>
    </section>
  );
}

export default Story;
