require("dotenv").config();
const dns = require("dns");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/Admin");

dns.setServers(["8.8.8.8", "8.8.4.4"]); // same fix as server.js

const USERNAME = "admin";
const PASSWORD = "ChangeMe123!"; // change this to your own strong password

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existing = await Admin.findOne({ username: USERNAME });
    if (existing) {
      console.log("Admin already exists. No changes made.");
      process.exit(0);
    }

    const passwordHash = await bcrypt.hash(PASSWORD, 10);
    await Admin.create({ username: USERNAME, passwordHash });

    console.log(`Admin created! Username: ${USERNAME} | Password: ${PASSWORD}`);
    console.log("IMPORTANT: change this password later and delete this script's plain password.");
    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exit(1);
  }
}

seed();