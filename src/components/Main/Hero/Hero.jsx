
import "./Hero.css";
import heroImage from "../../../assets/images/hero/hero.jpg";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
      id="home"
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <p className="hero-welcome">
            WELCOME TO FRIENDSHUB
          </p>

          <h1 className="hero-title">
            Friends &amp;
            <span>Memories</span>
          </h1>

          <p className="hero-description">
            Good friends make life better!
          </p>

          <a href="#story" className="hero-button">
            Explore More <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
