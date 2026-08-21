import "./Hero.css";
import { Link } from "react-router-dom";
import heroImage from "../../assets/optimized/image21.webp";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">

        <p className="tagline">☕ Freshly Brewed Everyday</p>

        <h1>
          Brewing Moments,
          <br />
          Blooming Memories.
        </h1>

        <p className="hero-text">
          Experience handcrafted coffee made from premium beans,
          served in a warm and cozy atmosphere where every cup tells
          a story.
        </p>

        <div className="hero-buttons">

          <Link to="/menu" className="hero-btn primary-btn">
            Order Now
          </Link>

          <Link to="/menu" className="hero-btn secondary-btn">
            View Menu
          </Link>

        </div>
      </div>

      <div className="hero-right">
        <img
          src={heroImage}
          alt="Coffee"
        />
      </div>
    </section>
  );
}

export default Hero;
