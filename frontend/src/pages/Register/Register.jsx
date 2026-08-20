import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";

import { StoreContext } from "../../context/StoreContextProvider/StoreContextProvider";

function Register() {
  const navigate = useNavigate();

  const { showNotification } =
    useContext(StoreContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check passwords
    if (
      formData.password !==
      formData.confirmPassword
    ) {
      showNotification(
        "Password Error",
        "Passwords do not match.",
        "error"
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      console.log(
        "Register response:",
        data
      );

      // REGISTRATION FAILED
      if (!response.ok || !data.success) {
        showNotification(
          "Registration Failed",
          data.message ||
            "Registration failed.",
          "error"
        );
        return;
      }

      // Save token returned by backend
      if (data.token) {
        localStorage.setItem(
          "token",
          data.token
        );
      }

      // Save logged-in user
      if (data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );
      }

      // SUCCESS
      showNotification(
        "Account Created ☕",
        "Your Brew & Bloom account was created successfully!",
        "success"
      );

      // Go to login
      navigate("/login");

    } catch (error) {
      console.error(
        "Registration error:",
        error
      );

      showNotification(
        "Connection Error",
        "Could not connect to the server. Please make sure the backend is running.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      <div className="register-card">

        <h1>Create Account</h1>

        <p>
          Join the Brew & Bloom community.
        </p>

        <form onSubmit={handleSubmit}>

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

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>

        </form>

        <p className="login-text">
          Already have an account?{" "}

          <Link to="/login">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;