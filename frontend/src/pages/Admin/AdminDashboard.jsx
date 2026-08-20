import "./AdminDashboard.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // FETCH ADMIN DASHBOARD
  // =====================================================

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/admin/dashboard",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      console.log("Admin dashboard:", data);

      if (!response.ok || !data.success) {
        setError(
          data.message ||
            "Unable to load admin dashboard"
        );
        return;
      }

      setStats(data.stats || {});

      setRecentOrders(
        data.recentOrders || []
      );
    } catch (error) {
      console.error(
        "Admin dashboard error:",
        error
      );

      setError(
        "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="admin-error">
        <h2>Unable to Load Dashboard</h2>

        <p>{error}</p>

        <button
          onClick={fetchDashboard}
        >
          Try Again
        </button>
      </div>
    );
  }

  // =====================================================
  // DASHBOARD
  // =====================================================

  return (
    <div className="admin-dashboard">

      {/* ================================
          HEADER
      ================================= */}

      <div className="admin-header">

        <div>
          <p className="admin-label">
            BREW & BLOOM
          </p>

          <h1>
            Admin Dashboard
          </h1>

          <p className="admin-subtitle">
            Manage your coffee shop from one place.
          </p>
        </div>

        <button
          className="admin-menu-btn"
          onClick={() => navigate("/menu")}
        >
          View Store
        </button>

      </div>


      {/* ================================
          STAT CARDS
      ================================= */}

      <div className="admin-stats">

        <div className="admin-stat-card">

          <div className="stat-icon">
            👥
          </div>

          <div>
            <p>Total Users</p>

            <h2>
              {stats.totalUsers}
            </h2>
          </div>

        </div>


        <div className="admin-stat-card">

          <div className="stat-icon">
            ☕
          </div>

          <div>
            <p>Total Products</p>

            <h2>
              {stats.totalProducts}
            </h2>
          </div>

        </div>


        <div className="admin-stat-card">

          <div className="stat-icon">
            📦
          </div>

          <div>
            <p>Total Orders</p>

            <h2>
              {stats.totalOrders}
            </h2>
          </div>

        </div>


        <div className="admin-stat-card">

          <div className="stat-icon">
            ₹
          </div>

          <div>
            <p>Total Revenue</p>

            <h2>
              ₹{Number(
                stats.totalRevenue || 0
              ).toLocaleString("en-IN")}
            </h2>
          </div>

        </div>

      </div>


      {/* ================================
          ADMIN ACTIONS
      ================================= */}

      <div className="admin-actions">

        <h2>
          Quick Management
        </h2>

        <div className="admin-action-grid">

          <button
            onClick={() =>
              navigate("/admin/orders")
            }
          >
            <span>📦</span>
            <strong>Manage Orders</strong>
            <small>
              View and update customer orders
            </small>
          </button>


          <button
            onClick={() =>
              navigate("/admin/products")
            }
          >
            <span>☕</span>
            <strong>Manage Products</strong>
            <small>
              Add, edit or remove coffee products
            </small>
          </button>


          <button
            onClick={() =>
              navigate("/admin/users")
            }
          >
            <span>👥</span>
            <strong>Manage Users</strong>
            <small>
              View registered customers
            </small>
          </button>

        </div>

      </div>


      {/* ================================
          RECENT ORDERS
      ================================= */}

      <div className="recent-orders">

        <div className="section-heading">

          <div>
            <h2>
              Recent Orders
            </h2>

            <p>
              Latest customer orders
            </p>
          </div>

          <button
            onClick={() =>
              navigate("/admin/orders")
            }
          >
            View All
          </button>

        </div>


        {recentOrders.length === 0 ? (

          <div className="no-orders">
            <p>
              No orders yet.
            </p>
          </div>

        ) : (

          <div className="orders-table">

            <div className="orders-table-header">

              <span>Customer</span>
              <span>Items</span>
              <span>Total</span>
              <span>Status</span>
              <span>Date</span>

            </div>


            {recentOrders.map(
              (order) => (

                <div
                  className="orders-table-row"
                  key={order._id}
                >

                  <span>
                    {order.user?.name ||
                      "Unknown User"}
                  </span>

                  <span>
                    {order.items?.length || 0}
                  </span>

                  <span>
                    ₹
                    {Number(
                      order.totalAmount || 0
                    ).toLocaleString(
                      "en-IN"
                    )}
                  </span>

                  <span>
                    <span
                      className={`order-status ${String(
                        order.orderStatus || ""
                      )
                        .toLowerCase()
                        .replaceAll(
                          " ",
                          "-"
                        )}`}
                    >
                      {order.orderStatus ||
                        "Placed"}
                    </span>
                  </span>

                  <span>
                    {order.createdAt
                      ? new Date(
                          order.createdAt
                        ).toLocaleDateString(
                          "en-IN"
                        )
                      : "-"}
                  </span>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default AdminDashboard;