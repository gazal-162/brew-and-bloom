import "./AdminOrders.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // FETCH ORDERS
  // =====================================================

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch("http://localhost:5000/api/admin/orders", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      console.log("Admin orders:", data);

      if (!response.ok || !data.success) {
        setError(data.message || "Unable to fetch orders");
        return;
      }

      setOrders(data.orders || []);
    } catch (error) {
      console.error("Fetch admin orders error:", error);

      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // =====================================================
  // UPDATE ORDER STATUS
  // =====================================================

  const updateStatus = async (orderId, orderStatus) => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/orders/${orderId}/status`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            orderStatus,
          }),
        },
      );

      const data = await response.json();

      console.log("Update order status:", data);

      if (!response.ok || !data.success) {
        alert(data.message || "Unable to update order status");
        return;
      }

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? {
                ...order,
                orderStatus,
              }
            : order,
        ),
      );
    } catch (error) {
      console.error("Update status error:", error);

      alert("Unable to connect to server.");
    }
  };

  // =====================================================
  // DELETE ORDER
  // =====================================================

  const deleteOrder = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this order?",
    );

    if (!confirmed) {
      return;
    }

    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/orders/${orderId}`,
        {
          method: "DELETE",

          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(data.message || "Unable to delete order");
        return;
      }

      setOrders((previousOrders) =>
        previousOrders.filter((order) => order._id !== orderId),
      );
    } catch (error) {
      console.error("Delete order error:", error);

      alert("Unable to connect to server.");
    }
  };

  // =====================================================
  // STATUS CLASS
  // =====================================================

  const getStatusClass = (status) => {
    return String(status || "")
      .toLowerCase()
      .replaceAll(" ", "-");
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="admin-orders-loading">
        <div className="admin-spinner"></div>

        <p>Loading orders...</p>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="admin-orders-error">
        <h2>Unable to Load Orders</h2>

        <p>{error}</p>

        <button onClick={fetchOrders}>Try Again</button>
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="admin-orders-page">
      {/* HEADER */}

      <div className="admin-orders-header">
        <div>
          <p className="admin-label">BREW & BLOOM</p>

          <h1>Manage Orders</h1>

          <p>View and update customer orders.</p>
        </div>

        <button className="back-admin-btn" onClick={() => navigate("/admin")}>
          ← Dashboard
        </button>
      </div>

      {/* ORDER COUNT */}

      <div className="orders-count-card">
        <div>
          <span>📦</span>
        </div>

        <div>
          <p>Total Orders</p>

          <h2>{orders.length}</h2>
        </div>
      </div>

      {/* ORDERS */}

      {orders.length === 0 ? (
        <div className="no-admin-orders">
          <div>📦</div>

          <h2>No Orders Yet</h2>

          <p>Customer orders will appear here.</p>
        </div>
      ) : (
        <div className="admin-orders-list">
          {orders.map((order) => (
            <div className="admin-order-card" key={order._id}>
              {/* ORDER HEADER */}

              <div className="admin-order-top">
                <div>
                  <span className="order-number">
                    Order #{order._id.slice(-6)}
                  </span>

                  <p className="order-date">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleString("en-IN")
                      : "-"}
                  </p>
                </div>

                <span
                  className={`admin-order-status ${getStatusClass(
                    order.orderStatus,
                  )}`}
                >
                  {order.orderStatus || "Placed"}
                </span>
              </div>

              {/* CUSTOMER */}

              <div className="admin-customer">
                <h3>Customer</h3>

                <p>
                  <strong>Name:</strong> {order.user?.name || "Unknown"}
                </p>

                <p>
                  <strong>Email:</strong> {order.user?.email || "-"}
                </p>

                <p>
                  <strong>Phone:</strong> {order.user?.phone || "-"}
                </p>
              </div>

              {/* ADDRESS */}

              <div className="admin-order-address">
                <h3>Delivery Address</h3>

                <p>{order.address || "Address not available"}</p>
              </div>

              {/* ITEMS */}

              <div className="admin-order-items">
                <h3>Items</h3>

                {order.items?.map((item, index) => (
                  <div className="admin-order-item" key={index}>
                    <div>
                      <strong>{item.product?.name || "Product"}</strong>

                      <span>× {item.quantity}</span>
                    </div>

                    <span>
                      ₹
                      {Number(item.price * item.quantity).toLocaleString(
                        "en-IN",
                      )}
                    </span>
                  </div>
                ))}
              </div>

              {/* TOTAL */}

              <div className="admin-order-total">
                <span>Total</span>

                <strong>
                  ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                </strong>
              </div>

              {/* ACTIONS */}

              <div className="admin-order-actions">
                <div>
                  <label>Update Status</label>

                  <select
                    value={order.orderStatus || "Placed"}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                  >
                    <option value="Placed">Placed</option>

                    <option value="Preparing">Preparing</option>

                    <option value="Out for Delivery">Out for Delivery</option>

                    <option value="Delivered">Delivered</option>

                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <button
                  className="delete-order-btn"
                  onClick={() => deleteOrder(order._id)}
                >
                  Delete Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
