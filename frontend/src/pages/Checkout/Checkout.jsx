
import "./Checkout.css";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContextProvider/StoreContextProvider";

function Checkout() {
  const {
    products,
    cartItems,
    setCartItems,
    fetchCart,
    showNotification,
  } = useContext(StoreContext);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    state: "",
    pin: "",
  });

  const [paymentMethod, setPaymentMethod] =
    useState("Cash on Delivery");

  const [loading, setLoading] = useState(false);

  // =====================================================
  // PRODUCT ID
  // =====================================================

  const getProductId = (product) => {
    return product._id || product.id;
  };

  // =====================================================
  // QUANTITY
  // =====================================================

  const getQuantity = (product) => {
    const id = getProductId(product);

    return cartItems[id] || 0;
  };

  // =====================================================
  // CART PRODUCTS
  // =====================================================

  const cartProducts = products.filter(
    (product) => getQuantity(product) > 0
  );

  // =====================================================
  // SUBTOTAL
  // =====================================================

  const subtotal = cartProducts.reduce(
    (total, product) => {
      return (
        total +
        Number(product.price) *
          getQuantity(product)
      );
    },
    0
  );

  // =====================================================
  // DELIVERY
  // =====================================================

  const delivery = subtotal > 0 ? 50 : 0;

  // =====================================================
  // TOTAL
  // =====================================================

  const total = subtotal + delivery;

  // =====================================================
  // INPUT CHANGE
  // =====================================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =====================================================
  // PLACE ORDER
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (loading) {
      return;
    }

    // Check cart
    if (cartProducts.length === 0) {
      showNotification(
        "Cart Empty",
        "Please add some coffee before placing your order.",
        "error"
      );
      return;
    }

    // Check login
    const token = localStorage.getItem("token");

    if (!token) {
      showNotification(
        "Login Required",
        "Please login before placing your order.",
        "error"
      );

      navigate("/login");
      return;
    }

    setLoading(true);

    try {
      // =================================================
      // PREPARE ORDER ITEMS
      // =================================================

      const orderItems = cartProducts.map(
        (product) => ({
          product: getProductId(product),
          quantity: getQuantity(product),
          price: Number(product.price),
        })
      );

      // =================================================
      // PREPARE ADDRESS
      // =================================================

      const fullAddress = [
        formData.name,
        formData.phone,
        formData.address,
        formData.city,
        formData.state,
        formData.pin,
      ]
        .filter(Boolean)
        .join(", ");

      // =================================================
      // SEND ORDER TO BACKEND
      // =================================================

      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            items: orderItems,

            totalAmount: total,

            address: fullAddress,

            paymentMethod: paymentMethod,
          }),
        }
      );

      const data = await response.json();

      console.log(
        "Create order response:",
        data
      );

      // =================================================
      // BACKEND ERROR
      // =================================================

      if (!response.ok || !data.success) {
        showNotification(
          "Order Failed",
          data.message ||
            "Unable to place your order.",
          "error"
        );

        return;
      }

      // =================================================
      // CLEAR FRONTEND CART
      // =================================================

      setCartItems({});

      // =================================================
      // REFRESH CART FROM BACKEND
      // =================================================

      if (fetchCart) {
        await fetchCart();
      }

      // =================================================
      // SAVE REAL MONGODB ORDER ID
      // =================================================

      localStorage.setItem(
        "lastOrderId",
        data.order._id
      );

      // =================================================
      // SUCCESS NOTIFICATION
      // =================================================

      showNotification(
        "Order Placed ☕",
        "Your Brew & Bloom order has been placed successfully!"
      );

      // =================================================
      // GO TO SUCCESS PAGE
      // =================================================

      setTimeout(() => {
        navigate("/success");
      }, 500);

    } catch (error) {
      console.error(
        "Place order error:",
        error
      );

      showNotification(
        "Something went wrong",
        "We couldn't place your order. Please try again.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // EMPTY CART
  // =====================================================

  if (cartProducts.length === 0) {
    return (
      <div className="checkout-page">

        <div className="checkout-header">
          <h1>Checkout</h1>

          <p>
            Your cart is currently empty.
          </p>
        </div>

        <div className="empty-checkout">

          <p>
            Please add some coffee to your cart
            before checkout.
          </p>

          <button
            className="place-order-btn"
            onClick={() => navigate("/menu")}
          >
            Browse Menu
          </button>

        </div>

      </div>
    );
  }

  // =====================================================
  // CHECKOUT PAGE
  // =====================================================

  return (
    <div className="checkout-page">

      <div className="checkout-header">

        <h1>Checkout</h1>

        <p>
          Complete your order by filling in your details.
        </p>

      </div>

      <div className="checkout-container">

        {/* =========================
            BILLING FORM
        ========================== */}

        <div className="checkout-form">

          <h2>Billing Details</h2>

          <form onSubmit={handleSubmit}>

            <div className="input-group">

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

            <div className="input-group">

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required
              />

            </div>

            <input
              type="text"
              name="address"
              placeholder="Street Address"
              value={formData.address}
              onChange={handleChange}
              required
            />

            <div className="input-group">

              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="pin"
                placeholder="PIN Code"
                value={formData.pin}
                onChange={handleChange}
                required
              />

            </div>

            <h3>Payment Method</h3>

            <div className="payment-method">

              <label>

                <input
                  type="radio"
                  name="payment"
                  value="Cash on Delivery"
                  checked={
                    paymentMethod ===
                    "Cash on Delivery"
                  }
                  onChange={(e) =>
                    setPaymentMethod(
                      e.target.value
                    )
                  }
                />

                Cash on Delivery

              </label>

              <label>

                <input
                  type="radio"
                  name="payment"
                  value="Credit / Debit Card"
                  checked={
                    paymentMethod ===
                    "Credit / Debit Card"
                  }
                  onChange={(e) =>
                    setPaymentMethod(
                      e.target.value
                    )
                  }
                />

                Credit / Debit Card

              </label>

              <label>

                <input
                  type="radio"
                  name="payment"
                  value="UPI"
                  checked={
                    paymentMethod === "UPI"
                  }
                  onChange={(e) =>
                    setPaymentMethod(
                      e.target.value
                    )
                  }
                />

                UPI

              </label>

            </div>

            <button
              type="submit"
              className="place-order-btn mobile-place-order"
              disabled={loading}
            >
              {loading
                ? "Placing Order..."
                : "Place Order"}
            </button>

          </form>

        </div>

        {/* =========================
            ORDER SUMMARY
        ========================== */}

        <div className="order-summary">

          <h2>Order Summary</h2>

          {cartProducts.map((product) => {

            const quantity =
              getQuantity(product);

            return (
              <div
                className="summary-item"
                key={getProductId(product)}
              >

                <span>
                  {product.name} × {quantity}
                </span>

                <span>
                  ₹
                  {Number(product.price) *
                    quantity}
                </span>

              </div>
            );
          })}

          <hr />

          <div className="summary-item">

            <span>Subtotal</span>

            <span>
              ₹{subtotal}
            </span>

          </div>

          <div className="summary-item">

            <span>Delivery</span>

            <span>
              ₹{delivery}
            </span>

          </div>

          <div className="summary-total">

            <span>Total</span>

            <span>
              ₹{total}
            </span>

          </div>

          <button
            type="button"
            className="place-order-btn desktop-place-order"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading
              ? "Placing Order..."
              : "Place Order"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default Checkout;
