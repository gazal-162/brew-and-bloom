import "./Featured.css";
import products from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";

function Featured() {
  const featuredCoffee = products.slice(0, 4);

  return (
    <section className="featured">
      <h2>Our Signature Brews</h2>

      <p className="featured-subtitle">
        Crafted with passion, brewed with perfection.
      </p>

      <div className="featured-container">
        {featuredCoffee.map((coffee) => (
          <ProductCard
            key={coffee.id}
            id={coffee.id}
            image={coffee.image}
            name={coffee.name}
            type={coffee.type}
            price={coffee.price}
          />
        ))}
      </div>
    </section>
  );
}

export default Featured;