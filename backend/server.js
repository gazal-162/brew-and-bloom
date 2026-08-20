import "dotenv/config";

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import adminSetupRoutes from "./routes/adminSetupRoute.js";

import sendEmail from "./utils/sendEmail.js";

const app = express();


// =====================================================
// MIDDLEWARE
// =====================================================

app.use(cors());
app.use(express.json());


// =====================================================
// ROUTES
// =====================================================

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/admin-setup", adminSetupRoutes);


// =====================================================
// HOME ROUTE
// =====================================================

app.get("/", (req, res) => {
  res.send("Brew & Bloom Backend is running!");
});


// =====================================================
// TEST EMAIL ROUTE
// =====================================================

app.get("/test-email", async (req, res) => {
  try {
    await sendEmail({
      to: process.env.EMAIL_USER,

      subject: "Brew & Bloom Email Test",

      html: `
        <div style="
          font-family: Arial, sans-serif;
          padding: 30px;
        ">
          <h2>Brew & Bloom ☕</h2>

          <p>
            Your email system is working successfully!
          </p>
        </div>
      `,
    });

    res.json({
      success: true,
      message: "Test email sent successfully",
    });

  } catch (error) {

    console.error(
      "Test email error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Email could not be sent",
    });
  }
});


// =====================================================
// SERVER
// =====================================================

const PORT = process.env.PORT || 5000;


const startServer = async () => {

  try {

    // Connect to MongoDB ONCE
    await connectDB();

    // Start server ONCE
    app.listen(PORT, () => {

      console.log(
        `Server running on http://localhost:${PORT}`
      );

    });

  } catch (error) {

    console.error(
      "Server startup error:",
      error
    );

    process.exit(1);
  }

};


startServer();