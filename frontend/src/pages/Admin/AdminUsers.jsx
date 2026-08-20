import "./AdminUsers.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminUsers() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/admin/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(
          data.message || "Unable to fetch users"
        );
        return;
      }

      setUsers(data.users || []);
    } catch (error) {
      console.error(error);
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/admin/users/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(
          data.message || "Unable to delete user"
        );
        return;
      }

      setUsers((previous) =>
        previous.filter(
          (user) => user._id !== id
        )
      );
    } catch (error) {
      console.error(error);
      alert("Unable to connect to server.");
    }
  };

  if (loading) {
    return (
      <div className="admin-users-loading">
        <div className="admin-spinner"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-users-error">
        <h2>Unable to Load Users</h2>
        <p>{error}</p>
        <button onClick={fetchUsers}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="admin-users-page">

      <div className="admin-users-header">

        <div>
          <p className="admin-label">
            BREW & BLOOM
          </p>

          <h1>Manage Users</h1>

          <p>
            View and manage registered customers.
          </p>
        </div>

        <button
          className="back-admin-btn"
          onClick={() => navigate("/admin")}
        >
          ← Dashboard
        </button>

      </div>

      <div className="users-count-card">
        <span>👥</span>

        <div>
          <p>Total Customers</p>
          <h2>{users.length}</h2>
        </div>
      </div>

      {users.length === 0 ? (
        <div className="no-users">
          <div>👥</div>
          <h2>No Users Yet</h2>
          <p>
            Registered customers will appear here.
          </p>
        </div>
      ) : (
        <div className="users-table">

          <div className="users-table-header">
            <span>Name</span>
            <span>Email</span>
            <span>Phone</span>
            <span>Joined</span>
            <span>Action</span>
          </div>

          {users.map((user) => (
            <div
              className="users-table-row"
              key={user._id}
            >

              <span className="user-name">
                {user.name}
              </span>

              <span>
                {user.email}
              </span>

              <span>
                {user.phone || "-"}
              </span>

              <span>
                {user.createdAt
                  ? new Date(
                      user.createdAt
                    ).toLocaleDateString("en-IN")
                  : "-"}
              </span>

              <button
                className="delete-user-btn"
                onClick={() =>
                  deleteUser(user._id)
                }
              >
                Delete
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default AdminUsers;