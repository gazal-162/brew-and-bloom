import "./BestSellers.css";
import products from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";

function BestSellers() {
  const bestSellers = products
    .filter((product) => product.bestseller)
    .slice(0, 4);

  return (
    <section className="bestsellers">

      <h2>Best Sellers</h2>

      <p className="bestsellers-subtitle">
        Loved by coffee lovers, brewed especially for you.
      </p>

      <div className="bestsellers-container">

        {bestSellers.map((coffee) => (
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

export default BestSellers;