
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "./models/User.js";
import connectDB from "./config/db.js";

const createAdmin = async () => {
  try {
    await connectDB();

    const adminEmail = "admin@brewandbloom.com";
    const adminPassword = "Admin@123";

    const existingAdmin = await User.findOne({
      email: adminEmail,
    });

    if (existingAdmin) {
      console.log("Admin already exists.");

      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(
      adminPassword,
      10
    );

    const admin = await User.create({
      name: "Brew & Bloom Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
    });

    console.log("================================");
    console.log("ADMIN CREATED SUCCESSFULLY");
    console.log("================================");
    console.log("Email:", admin.email);
    console.log("Password:", adminPassword);
    console.log("Role:", admin.role);
    console.log("================================");

    process.exit(0);
  } catch (error) {
    console.error(
      "Error creating admin:",
      error
    );

    process.exit(1);
  }
};

createAdmin();
