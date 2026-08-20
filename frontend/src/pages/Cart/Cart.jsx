import "./Cart.css";
import { FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useContext } from "react";

import {
  StoreContext,
} from "../../context/StoreContextProvider/StoreContextProvider";

const images = import.meta.glob(
  "../../assets/*",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function getImage(imageName) {
  if (!imageName) return "";

  const imagePath = Object.keys(images).find(
    (path) => path.endsWith(`/${imageName}`)
  );

  return imagePath ? images[imagePath] : "";
}

function Cart() {
  const {
    products,
    cartItems,
    addToCart,
    removeFromCart,
    showNotification,
  } = useContext(StoreContext);

  // =====================================================
  // CART PRODUCTS
  // =====================================================

  const cartProducts = products.filter(
    (product) =>
      cartItems[product._id] > 0
  );

  // =====================================================
  // PRICE CALCULATIONS
  // =====================================================

  const subtotal = cartProducts.reduce(
    (total, product) =>
      total +
      Number(product.price) *
        cartItems[product._id],
    0
  );

  const delivery =
    cartProducts.length > 0 ? 50 : 0;

  const total = subtotal + delivery;

  // =====================================================
  // REMOVE ENTIRE PRODUCT
  // =====================================================

  const handleRemoveProduct = async (product) => {
    const quantity =
      cartItems[product._id] || 0;

    if (quantity === 0) return;

    // Remove one by one
    for (let i = 0; i < quantity; i++) {
      await removeFromCart(product._id);
    }

    showNotification(
      "Removed from Cart",
      `${product.name} has been removed from your cart.`,
      "success"
    );
  };

  return (
    <div className="cart-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="cart-header">

        <h1>Shopping Cart</h1>

        <p>
          Review your selected items before checkout.
        </p>

      </div>

      {/* =================================================
          CART CONTAINER
      ================================================= */}

      <div className="cart-container">

        {/* =================================================
            CART ITEMS
        ================================================= */}

        <div className="cart-items">

          {cartProducts.length === 0 ? (

            <div className="empty-cart">

              <h2>
                Your cart is empty ☕
              </h2>

              <p>
                Add some delicious coffee
                to get started.
              </p>

              <Link
                to="/menu"
                className="continue-shopping"
              >
                Browse Menu
              </Link>

            </div>

          ) : (

            cartProducts.map((product) => {

              const quantity =
                cartItems[product._id];

              return (
                <div
                  className="cart-item"
                  key={product._id}
                >

                  {/* PRODUCT IMAGE */}

                  <img
                    src={getImage(product.image)}
                    alt={product.name}
                  />

                  {/* PRODUCT DETAILS */}

                  <div className="cart-details">

                    <h3>
                      {product.name}
                    </h3>

                    <p>
                      ₹{product.price}
                    </p>

                    {/* QUANTITY */}

                    <div className="quantity">

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(
                            product._id
                          )
                        }
                      >
                        -
                      </button>

                      <span>
                        {quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          addToCart(
                            product._id
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                  </div>

                  {/* REMOVE */}

                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() =>
                      handleRemoveProduct(
                        product
                      )
                    }
                    aria-label={`Remove ${product.name}`}
                  >
                    <FaTrash />
                  </button>

                </div>
              );
            })
          )}

        </div>

        {/* =================================================
            ORDER SUMMARY
        ================================================= */}

        {cartProducts.length > 0 && (

          <div className="cart-summary">

            <h2>
              Order Summary
            </h2>

            <div className="summary-row">

              <span>
                Subtotal
              </span>

              <span>
                ₹{subtotal}
              </span>

            </div>

            <div className="summary-row">

              <span>
                Delivery
              </span>

              <span>
                ₹{delivery}
              </span>

            </div>

            <div className="summary-row total">

              <span>
                Total
              </span>

              <span>
                ₹{total}
              </span>

            </div>

            <Link
              to="/checkout"
              className="checkout-btn"
            >
              Proceed to Checkout
            </Link>

          </div>

        )}

      </div>

    </div>
  );
}

export default Cart;