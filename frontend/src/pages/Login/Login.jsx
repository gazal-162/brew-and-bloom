import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";

import { StoreContext } from "../../context/StoreContextProvider/StoreContextProvider";

function Login() {
  const navigate = useNavigate();

  const { showNotification, loadUserData } = useContext(StoreContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      // =====================================================
      // DEBUG LOGIN RESPONSE
      // =====================================================

      console.log("LOGIN RESPONSE:", data);
      console.log("LOGIN USER:", data.user);
      console.log("LOGIN ROLE:", data.user?.role);

      // =====================================================
      // LOGIN FAILED
      // =====================================================

      if (!response.ok || !data.success) {
        showNotification(
          "Login Failed",
          data.message || "Invalid email or password.",
          "error"
        );

        return;
      }

      // =====================================================
      // SAVE JWT TOKEN
      // =====================================================

      localStorage.setItem("token", data.token);

      console.log("Token saved successfully");

      // =====================================================
      // SAVE USER
      // =====================================================

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      console.log("User saved:", data.user);

      // =====================================================
      // LOGIN FLAG
      // =====================================================

      localStorage.setItem("isLoggedIn", "true");

      // =====================================================
      // TELL STORE CONTEXT USER LOGGED IN
      // =====================================================

      window.dispatchEvent(new Event("authChanged"));

      // =====================================================
      // LOAD USER CART / DATA
      // =====================================================

      await loadUserData();

      // =====================================================
      // SUCCESS NOTIFICATION
      // =====================================================

      showNotification(
        "Welcome Back ☕",
        `Welcome ${data.user?.name || "to Brew & Bloom"}!`,
        "success"
      );

      // =====================================================
      // REDIRECT BASED ON USER ROLE
      // =====================================================

      if (data.user?.role === "admin") {
        console.log("REDIRECTING TO ADMIN");

        navigate("/admin");
      } else {
        console.log("REDIRECTING TO HOME");

        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error);

      showNotification(
        "Connection Error",
        "Unable to connect to the server.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h1>Welcome Back</h1>

        <p>
          Login to your Brew & Bloom account.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Link
            to="/forgot-password"
            className="forgot-link"
          >
            Forgot Password?
          </Link>

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="register-text">
          Don't have an account?{" "}
          <Link to="/register">
            Create Account
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
