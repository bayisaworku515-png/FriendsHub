
import "./Moments.css";
import { Camera } from "lucide-react";

function Moments() {
  return (
    <section className="moments" id="moments">
      <div className="moments-icon">
        <Camera />
      </div>

      <div className="moments-content">
        <h2>Our Best Moments</h2>

        <p>
          Every picture tells a story.
          Let's celebrate the memories we share.
        </p>

        <a href="#gallery" className="moments-button">
          View Gallery →
        </a>
      </div>
    </section>
  );
}

export default Moments;
