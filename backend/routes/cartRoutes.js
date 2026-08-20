import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import Cart from "../models/Cart.js";

const router = express.Router();

// =====================================================
// GET CART
// GET /api/cart
// =====================================================

router.get("/", authMiddleware, async (req, res) => {
  try {
    let cart = await Cart.findOne({
      user: req.userId,
    }).populate("items.product");

    if (!cart) {
      cart = await Cart.create({
        user: req.userId,
        items: [],
      });
    }

    return res.json({
      success: true,
      cart,
    });
  } catch (error) {
    console.error("Get cart error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch cart",
    });
  }
});

// =====================================================
// ADD TO CART
// POST /api/cart/add
// =====================================================

router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    let cart = await Cart.findOne({
      user: req.userId,
    });

    if (!cart) {
      cart = new Cart({
        user: req.userId,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) =>
        item.product.toString() === productId.toString()
    );

    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      cart.items.push({
        product: productId,
        quantity: Number(quantity),
      });
    }

    await cart.save();

    await cart.populate("items.product");

    return res.json({
      success: true,
      message: "Product added to cart",
      cart,
    });
  } catch (error) {
    console.error("Add to cart error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to add product to cart",
    });
  }
});

// =====================================================
// REMOVE FROM CART
// DELETE /api/cart/remove/:itemId
// =====================================================

router.delete(
  "/remove/:itemId",
  authMiddleware,
  async (req, res) => {
    try {
      const { itemId } = req.params;

      const cart = await Cart.findOne({
        user: req.userId,
      });

      if (!cart) {
        return res.status(404).json({
          success: false,
          message: "Cart not found",
        });
      }

      cart.items = cart.items.filter(
        (item) =>
          item.product.toString() !== itemId.toString()
      );

      await cart.save();

      await cart.populate("items.product");

      return res.json({
        success: true,
        message: "Product removed from cart",
        cart,
      });
    } catch (error) {
      console.error("Remove from cart error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to remove product from cart",
      });
    }
  }
);

export default router;