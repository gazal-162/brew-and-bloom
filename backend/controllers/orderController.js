
import Order from "../models/Order.js";

// =====================================================
// CREATE ORDER
// =====================================================

export const createOrder = async (req, res) => {
  try {
    const {
      items,
      totalAmount,
      address,
      paymentMethod,
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order must contain products",
      });
    }

    const order = await Order.create({
      user: req.userId,
      items,
      totalAmount,
      address,
      paymentMethod,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });

  } catch (error) {
    console.error(
      "Create order error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not create order",
    });
  }
};


// =====================================================
// GET MY ORDERS
// =====================================================

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.userId,
    }).populate("items.product");

    res.json({
      success: true,
      orders,
    });

  } catch (error) {
    console.error(
      "Get my orders error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not fetch orders",
    });
  }
};


// =====================================================
// GET SINGLE ORDER
// =====================================================

export const getOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.userId,
    }).populate("items.product");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.json({
      success: true,
      order,
    });

  } catch (error) {
    console.error(
      "Get order error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not fetch order",
    });
  }
};
