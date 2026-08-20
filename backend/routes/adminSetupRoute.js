import express from "express";
import User from "../models/User.js";

const adminSetupRouter = express.Router();

// =====================================================
// MAKE EXISTING USER ADMIN
// =====================================================

adminSetupRouter.put("/make-admin", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.role = "admin";

    await user.save();

    res.json({
      success: true,
      message: "User is now an admin",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Make admin error:", error);

    res.status(500).json({
      success: false,
      message: "Could not make user admin",
    });
  }
});

export default adminSetupRouter;