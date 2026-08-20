import express from "express";

import {
  getDashboardStats,
  getAllUsers,
  getAllOrders,
  getAdminOrder,
  updateOrderStatus,
  deleteOrder,
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  deleteUser,
} from "../controllers/adminController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const adminRouter = express.Router();

// =====================================================
// DASHBOARD
// =====================================================

adminRouter.get(
  "/dashboard",
  authMiddleware,
  adminMiddleware,
  getDashboardStats
);

// =====================================================
// USERS
// =====================================================

adminRouter.get(
  "/users",
  authMiddleware,
  adminMiddleware,
  getAllUsers
);

adminRouter.delete(
  "/users/:id",
  authMiddleware,
  adminMiddleware,
  deleteUser
);

// =====================================================
// ORDERS
// =====================================================

adminRouter.get(
  "/orders",
  authMiddleware,
  adminMiddleware,
  getAllOrders
);

adminRouter.get(
  "/orders/:id",
  authMiddleware,
  adminMiddleware,
  getAdminOrder
);

adminRouter.put(
  "/orders/:id/status",
  authMiddleware,
  adminMiddleware,
  updateOrderStatus
);

adminRouter.delete(
  "/orders/:id",
  authMiddleware,
  adminMiddleware,
  deleteOrder
);

// =====================================================
// PRODUCTS
// =====================================================

adminRouter.get(
  "/products",
  authMiddleware,
  adminMiddleware,
  getAllProducts
);

adminRouter.post(
  "/products",
  authMiddleware,
  adminMiddleware,
  createProduct
);

adminRouter.put(
  "/products/:id",
  authMiddleware,
  adminMiddleware,
  updateProduct
);

adminRouter.delete(
  "/products/:id",
  authMiddleware,
  adminMiddleware,
  deleteProduct
);

export default adminRouter;