import Cart from "../models/Cart.js";

// =====================================================
// GET CART
// =====================================================

export const getCart = async (req, res) => {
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

    res.json({
      success: true,
      cart,
    });
  } catch (error) {
    console.error(
      "Get cart error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not fetch cart",
    });
  }
};

// =====================================================
// ADD TO CART
// =====================================================

export const addToCart = async (req, res) => {
  try {
    const {
      productId,
      quantity = 1,
    } = req.body;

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
      cart = await Cart.create({
        user: req.userId,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) =>
        item.product.toString() ===
        productId.toString()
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

    const updatedCart = await Cart.findById(
      cart._id
    ).populate("items.product");

    res.json({
      success: true,
      message: "Product added to cart",
      cart: updatedCart,
    });
  } catch (error) {
    console.error(
      "Add cart error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not add to cart",
    });
  }
};

// =====================================================
// REMOVE FROM CART
// =====================================================

export const removeFromCart = async (
  req,
  res
) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({
      user: req.userId,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) =>
        item.product.toString() ===
        productId.toString()
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Product not in cart",
      });
    }

    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      cart.items = cart.items.filter(
        (item) =>
          item.product.toString() !==
          productId.toString()
      );
    }

    await cart.save();

    const updatedCart = await Cart.findById(
      cart._id
    ).populate("items.product");

    res.json({
      success: true,
      message: "Cart updated",
      cart: updatedCart,
    });
  } catch (error) {
    console.error(
      "Remove cart error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not update cart",
    });
  }
};