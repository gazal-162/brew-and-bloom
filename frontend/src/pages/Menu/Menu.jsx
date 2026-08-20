import "./Menu.css";
import { useState, useContext } from "react";

import ProductCard from "../../components/ProductCard/ProductCard";
import { StoreContext } from "../../context/StoreContextProvider/StoreContextProvider";

function Menu() {
  const { products } = useContext(StoreContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Hot Coffee",
    "Cold Coffee",
    "Coffee Dessert",
  ];

  const filteredProducts = products.filter((product) => {
    const productName = product.name || "";
    const productCategory = product.category || "";

    const matchesSearch = productName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      productCategory === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="menu-page">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="menu-header">

        <h1>Our Menu</h1>

        <p>
          Freshly brewed coffee crafted with premium ingredients.
        </p>

        <input
          type="text"
          placeholder="Search Coffee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* =================================================
            CATEGORY FILTERS
        ================================================= */}

        <div className="menu-filters">

          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item ? "active" : ""
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}

        </div>

      </div>

      {/* =====================================================
          PRODUCTS
      ===================================================== */}

      <div className="menu-grid">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <ProductCard
              key={product._id}
              product={product}
            />

          ))

        ) : (

          <div className="no-products">

            <h3>No coffee found</h3>

            <p>
              {products.length === 0
                ? "Loading products..."
                : "Try searching for another coffee."}
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default Menu;