import "./About.css";
import coffeeMachine from "../../assets/image23.jpg";

function About() {
  return (
    <section className="about">

      <div className="about-image">
        <img src={coffeeMachine} alt="Coffee Machine" />
      </div>

      <div className="about-content">

        <span>ABOUT US</span>

        <h2>Every Cup Has A Story.</h2>

        <p>
          At Brew & Bloom, every cup is carefully crafted using premium
          coffee beans and fresh ingredients. Our café is a place where
          people gather to relax, connect, and enjoy handcrafted beverages
          in a warm and welcoming atmosphere.
        </p>

        <div className="about-stats">

          <div>
            <h3>25+</h3>
            <p>Signature Drinks</p>
          </div>

          <div>
            <h3>10k+</h3>
            <p>Happy Customers</p>
          </div>

          <div>
            <h3>100%</h3>
            <p>Fresh Coffee Beans</p>
          </div>

        </div>

        <button>Learn More</button>

      </div>

    </section>
  );
}

export default About;