import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "../components/Layout/Layout";

import Home from "../pages/Home/Home";
import Menu from "../pages/Menu/Menu";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import Cart from "../pages/Cart/Cart";

import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Checkout from "../pages/Checkout/Checkout";
import OrderSuccess from "../pages/OrderSuccess/OrderSuccess";
import Orders from "../pages/Orders/Orders";
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";

import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminProducts from "../pages/Admin/AdminProducts";
import AdminOrders from "../pages/Admin/AdminOrders";
import AdminUsers from "../pages/Admin/AdminUsers";
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            CUSTOMER WEBSITE
        ========================= */}

        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="menu" element={<Menu />} />

          <Route path="about" element={<About />} />

          <Route path="contact" element={<Contact />} />

          <Route path="cart" element={<Cart />} />

          <Route path="login" element={<Login />} />

          <Route path="register" element={<Register />} />

          <Route path="checkout" element={<Checkout />} />

          <Route path="success" element={<OrderSuccess />} />

          <Route path="orders" element={<Orders />} />

          <Route
            path="forgot-password"
            element={<ForgotPassword />}
          />
        </Route>
        


        {/* =========================
            ADMIN WEBSITE
        ========================= */}

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/orders"
          element={<AdminOrders />}
        />

        <Route
          path="/admin/products"
          element={<AdminProducts />}
        />
<Route
  path="/admin/users"
  element={<AdminUsers />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;