import "./Testimonials.css";

import p1 from "../../assets/p1.jpg";
import p2 from "../../assets/p2.jpg";
import p3 from "../../assets/p3.jpg";

const reviews = [
  {
    id: 1,
    image: p1,
    name: "Daniel Carter",
    review:
      "Absolutely loved the Caramel Latte! The atmosphere is cozy and the coffee is always fresh.",
  },
  {
    id: 2,
    image: p2,
    name: "Michael Brown",
    review:
      "The best coffee shop I've visited. Friendly staff and amazing handcrafted drinks.",
  },
  {
    id: 3,
    image: p3,
    name: "Emily Johnson",
    review:
      "A perfect place to relax and work. Every cup tastes incredible. Highly recommended!",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">

      <h2>What Our Customers Say</h2>

      <p>
        Thousands of coffee lovers enjoy Brew & Bloom every day.
      </p>

      <div className="testimonial-container">

        {reviews.map((review) => (
          <div className="testimonial-card" key={review.id}>

            <img src={review.image} alt={review.name} />

            <h3>{review.name}</h3>

            <div className="stars">★★★★★</div>

            <p>{review.review}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Testimonials;