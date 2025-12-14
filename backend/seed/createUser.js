// backend/seed/createUser.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User.js");

dotenv.config();

async function createUser() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    const user = new User({
      name: "Test User",
      email: "user@local.com",
      password: "user123",
      isAdmin: false
    });

    await user.save();

    console.log("Normal user created:");
    console.log({
      email: "user@local.com",
      password: "user123",
      role: "user"
    });

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

createUser();
