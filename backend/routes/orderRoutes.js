import express from "express";

import {
  createOrder,
  getMyOrders,
  getOrder,
} from "../controllers/orderController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const orderRouter = express.Router();

// Create order
orderRouter.post(
  "/",
  authMiddleware,
  createOrder
);

// Get logged-in user's orders
orderRouter.get(
  "/my-orders",
  authMiddleware,
  getMyOrders
);

// Get single order
orderRouter.get(
  "/:id",
  authMiddleware,
  getOrder
);

export default orderRouter;