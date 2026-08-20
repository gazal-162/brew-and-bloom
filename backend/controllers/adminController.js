import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

// =====================================================
// ADMIN DASHBOARD
// =====================================================

export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalProducts = await Product.countDocuments();

    const totalOrders = await Order.countDocuments();

    const orders = await Order.find();

    const totalRevenue = orders.reduce(
      (total, order) => {
        return total + Number(order.totalAmount || 0);
      },
      0
    );

    const pendingOrders = await Order.countDocuments({
      orderStatus: "Placed",
    });

    const preparingOrders = await Order.countDocuments({
      orderStatus: "Preparing",
    });

    const completedOrders = await Order.countDocuments({
      orderStatus: "Delivered",
    });

    res.json({
      success: true,

      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue,
        pendingOrders,
        preparingOrders,
        completedOrders,
      },
    });
  } catch (error) {
    console.error(
      "Dashboard stats error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not fetch dashboard statistics",
    });
  }
};


// =====================================================
// GET ALL USERS
// =====================================================

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password -resetPasswordToken -resetPasswordExpires")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      users,
    });
  } catch (error) {
    console.error(
      "Get all users error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not fetch users",
    });
  }
};


// =====================================================
// GET ALL ORDERS
// =====================================================

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate(
        "user",
        "name email phone"
      )
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error(
      "Get all orders error:",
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

export const getAdminOrder = async (req, res) => {
  try {
    const order = await Order.findById(
      req.params.id
    )
      .populate(
        "user",
        "name email phone"
      )
      .populate("items.product");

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
      "Get admin order error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not fetch order",
    });
  }
};


// =====================================================
// UPDATE ORDER STATUS
// =====================================================

export const updateOrderStatus = async (
  req,
  res
) => {
  try {
    const { orderStatus } = req.body;

    if (!orderStatus) {
      return res.status(400).json({
        success: false,
        message: "Order status is required",
      });
    }

    const allowedStatuses = [
      "Placed",
      "Preparing",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        orderStatus,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error(
      "Update order status error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not update order status",
    });
  }
};


// =====================================================
// DELETE ORDER
// =====================================================

export const deleteOrder = async (
  req,
  res
) => {
  try {
    const order = await Order.findByIdAndDelete(
      req.params.id
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.json({
      success: true,
      message: "Order deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete order error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not delete order",
    });
  }
};


// =====================================================
// GET ALL PRODUCTS
// =====================================================

export const getAllProducts = async (
  req,
  res
) => {
  try {
    const products = await Product.find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      products,
    });
  } catch (error) {
    console.error(
      "Get admin products error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not fetch products",
    });
  }
};


// =====================================================
// ADD PRODUCT
// =====================================================

export const createProduct = async (
  req,
  res
) => {
  try {
    const {
      name,
      price,
      category,
      description,
      image,
    } = req.body;

    if (
      !name ||
      price === undefined ||
      !category
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Name, price and category are required",
      });
    }

    const product = await Product.create({
      name,
      price: Number(price),
      category,
      description: description || "",
      image: image || "",
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error(
      "Create product error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not create product",
    });
  }
};


// =====================================================
// UPDATE PRODUCT
// =====================================================

export const updateProduct = async (
  req,
  res
) => {
  try {
    const {
      name,
      price,
      category,
      description,
      image,
    } = req.body;

    const updateData = {};

    if (name !== undefined) {
      updateData.name = name;
    }

    if (price !== undefined) {
      updateData.price = Number(price);
    }

    if (category !== undefined) {
      updateData.category = category;
    }

    if (description !== undefined) {
      updateData.description = description;
    }

    if (image !== undefined) {
      updateData.image = image;
    }

    const product =
      await Product.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error(
      "Update product error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not update product",
    });
  }
};


// =====================================================
// DELETE PRODUCT
// =====================================================

export const deleteProduct = async (
  req,
  res
) => {
  try {
    const product =
      await Product.findByIdAndDelete(
        req.params.id
      );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete product error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not delete product",
    });
  }
};


// =====================================================
// DELETE USER
// =====================================================

export const deleteUser = async (
  req,
  res
) => {
  try {
    const user =
      await User.findByIdAndDelete(
        req.params.id
      );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete user error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not delete user",
    });
  }
};