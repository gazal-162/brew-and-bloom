import "./Navbar.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import {
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaUser,
} from "react-icons/fa";

import { StoreContext } from "../../context/StoreContextProvider/StoreContextProvider";
import logo from "../../assets/logo.png";

function Navbar() {
  const {
    cartItems,
    showNotification,
  } = useContext(StoreContext);

  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const savedUser = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  const cartCount = Object.values(cartItems).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    // Remove login information
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Clear cart for logged-out user
    window.dispatchEvent(
      new Event("authChanged")
    );

    closeMenu();

    showNotification(
      "Logged Out 👋",
      "You have been successfully logged out.",
      "success"
    );

    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* LOGO */}

      <Link
        to="/"
        className="navbar-logo"
        onClick={closeMenu}
      >
        <img
          src={logo}
          alt="Brew & Bloom"
        />
      </Link>

      {/* NAVIGATION LINKS */}

      <div
        className={`nav-links ${
          menuOpen ? "active" : ""
        }`}
      >

        <Link
          to="/"
          className={
            location.pathname === "/"
              ? "active-link"
              : ""
          }
          onClick={closeMenu}
        >
          Home
        </Link>

        <Link
          to="/menu"
          className={
            location.pathname === "/menu"
              ? "active-link"
              : ""
          }
          onClick={closeMenu}
        >
          Menu
        </Link>

        <Link
          to="/about"
          className={
            location.pathname === "/about"
              ? "active-link"
              : ""
          }
          onClick={closeMenu}
        >
          About
        </Link>

        <Link
          to="/contact"
          className={
            location.pathname === "/contact"
              ? "active-link"
              : ""
          }
          onClick={closeMenu}
        >
          Contact
        </Link>

      </div>

      {/* RIGHT SIDE */}

      <div className="navbar-actions">

        {/* CART */}

        <Link
          to="/cart"
          className="nav-icon"
          onClick={closeMenu}
          aria-label="Shopping cart"
        >
          <FaShoppingBag />

          {cartCount > 0 && (
            <span className="nav-badge">
              {cartCount}
            </span>
          )}
        </Link>

        {/* USER / LOGIN */}

        {isLoggedIn ? (

          <div className="user-section">

            <span className="user-name">
              <FaUser />
              {savedUser?.name || "User"}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>

          </div>

        ) : (

          <Link
            to="/login"
            className="login-btn"
            onClick={closeMenu}
          >
            Login
          </Link>

        )}

        {/* MOBILE MENU */}

        <button
          className="menu-toggle"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? (
            <FaTimes />
          ) : (
            <FaBars />
          )}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;