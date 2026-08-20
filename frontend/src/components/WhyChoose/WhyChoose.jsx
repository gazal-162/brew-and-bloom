import "./WhyChoose.css";
import {
  FaCoffee,
  FaLeaf,
  FaShippingFast,
  FaHeart,
} from "react-icons/fa";

function WhyChoose() {
  return (
    <section className="whychoose">

      <div className="section-title">
        <h2>Why Choose Brew & Bloom?</h2>

        <p>
          Every cup is crafted with love, premium ingredients, and
          a passion for unforgettable coffee experiences.
        </p>
      </div>

      <div className="why-container">

        <div className="why-card">
          <FaCoffee className="icon" />
          <h3>Premium Coffee</h3>
          <p>
            Carefully selected Arabica beans roasted to perfection.
          </p>
        </div>

        <div className="why-card">
          <FaLeaf className="icon" />
          <h3>Fresh Ingredients</h3>
          <p>
            Organic milk, natural syrups, and freshly ground beans.
          </p>
        </div>

        <div className="why-card">
          <FaShippingFast className="icon" />
          <h3>Fast Delivery</h3>
          <p>
            Hot coffee delivered quickly to your doorstep.
          </p>
        </div>

        <div className="why-card">
          <FaHeart className="icon" />
          <h3>Cozy Experience</h3>
          <p>
            Relax, connect, and enjoy every sip in comfort.
          </p>
        </div>

      </div>

    </section>
  );
}

export default WhyChoose;