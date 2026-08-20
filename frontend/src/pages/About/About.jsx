import "./About.css";

import cafeImage from "../../assets/image23.jpg";

function About() {
  return (
    <section className="about-page">

      <div className="about-banner">
        <h1>About Brew & Bloom</h1>
        <p>Brewing Happiness, One Cup at a Time.</p>
      </div>

      <div className="about-container">

        <div className="about-image">
          <img src={cafeImage} alt="Coffee Shop" />
        </div>

        <div className="about-content">

          <h2>Our Story</h2>

          <p>
            Brew & Bloom was created with one simple dream —
            to serve handcrafted coffee made from premium beans
            while creating a cozy space where people can relax,
            connect, and create memories.
          </p>

          <p>
            Every drink is prepared with care using freshly roasted
            beans and high-quality ingredients. Whether you're
            meeting friends, working remotely, or simply taking
            a break, Brew & Bloom is your second home.
          </p>

          <div className="about-info">

            <div>
              <h3>25+</h3>
              <span>Signature Drinks</span>
            </div>

            <div>
              <h3>10K+</h3>
              <span>Happy Customers</span>
            </div>

            <div>
              <h3>2026</h3>
              <span>Established</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;