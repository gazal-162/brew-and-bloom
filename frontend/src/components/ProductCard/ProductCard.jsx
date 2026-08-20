import "./ProductCard.css";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContextProvider/StoreContextProvider";

const images = import.meta.glob("../../assets/*", {
  eager: true,
  query: "?url",
  import: "default",
});

function getImage(imageName) {
  if (!imageName) return "";

  const imagePath = Object.keys(images).find(
    (path) => path.endsWith(`/${imageName}`)
  );

  return imagePath ? images[imagePath] : imageName;
}

function ProductCard({
  product,
  id,
  image,
  name,
  type,
  category,
  price,
}) {
  const {
    cartItems,
    addToCart,
  } = useContext(StoreContext);

  // Supports BOTH:
  // 1. MongoDB product from Menu
  // 2. Local product from Home

  const currentProduct = product || {
    _id: id,
    id,
    image,
    name,
    type,
    category,
    price,
  };

  const productId =
    currentProduct._id || currentProduct.id;

  const productName =
    currentProduct.name || "Coffee";

  const productImage =
    currentProduct.image || "";

  const productPrice =
    currentProduct.price || 0;

  const productType =
    currentProduct.type ||
    currentProduct.category ||
    "";

  // -------------------------------
  // CART
  // -------------------------------

  const cartQuantity =
    cartItems[productId] || 0;

  const handleAddToCart = async () => {
    // Cart only works for MongoDB products
    if (!currentProduct._id) {
      alert("Please add this product from the Menu.");
      return;
    }

    await addToCart(productId);
  };

  return (
    <div className="product-card">

      {/* PRODUCT IMAGE */}

      <div className="product-image-container">

        <img
          src={getImage(productImage)}
          alt={productName}
          className="product-image"
        />

      </div>

      {/* PRODUCT INFO */}

      <div className="product-info">

        <p className="coffee-type">
          {productType}
        </p>

        <h3>
          {productName}
        </h3>

        <h4>
          ₹{productPrice}
        </h4>

        <button
          type="button"
          className="add-cart-btn"
          onClick={handleAddToCart}
        >
          {cartQuantity > 0
            ? `Add Again (${cartQuantity})`
            : "Add to Cart"}
        </button>

      </div>

    </div>
  );
}

export default ProductCard;