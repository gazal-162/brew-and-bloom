import "./ProductCard.css";
import { useContext } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { StoreContext } from "../../context/StoreContextProvider/StoreContextProvider";

function ProductCard({
  id,
  image,
  name,
  category,
  price,
}) {
  const {
    cartItems,
    wishlistItems,
    addToCart,
    toggleWishlist,
  } = useContext(StoreContext);

  const isWishlisted = wishlistItems.includes(id);

  return (
    <div className="product-card">

      <div className="product-image-container">

        <img
          src={image}
          alt={name}
          className="product-image"
        />

        <button
          className={`wishlist-btn ${
            isWishlisted ? "wishlisted" : ""
          }`}
          onClick={() => toggleWishlist(id)}
          aria-label={
            isWishlisted
              ? `Remove ${name} from wishlist`
              : `Add ${name} to wishlist`
          }
        >
          {isWishlisted ? <FaHeart /> : <FaRegHeart />}
        </button>

      </div>

      <div className="product-info">

        <p className="coffee-type">
          {category}
        </p>

        <h3>{name}</h3>

        <h4>₹{price}</h4>

        <button
          className="add-cart-btn"
          onClick={() => addToCart(id)}
        >
          {cartItems[id] > 0
            ? `Add Again (${cartItems[id]})`
            : "Add to Cart"}
        </button>

      </div>

    </div>
  );
}

export default ProductCard;