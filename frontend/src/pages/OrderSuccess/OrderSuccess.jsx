import "./OrderSuccess.css";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

function OrderSuccess() {
  return (
    <div className="success-page">

      <div className="success-card">

        <FaCheckCircle className="success-icon" />

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for choosing Brew & Bloom.
          Your coffee is being freshly prepared.
        </p>

        <div className="order-details">

          <p>
            <strong>Order ID:</strong> BB2026001
          </p>

          <p>
            <strong>Estimated Delivery:</strong> 25 - 35 Minutes
          </p>

        </div>

        <div className="success-buttons">

          <Link to="/" className="home-btn">
            Continue Shopping
          </Link>

          <Link to="/orders" className="orders-btn">
            View Orders
          </Link>

        </div>

      </div>

    </div>
  );
}

export default OrderSuccess;