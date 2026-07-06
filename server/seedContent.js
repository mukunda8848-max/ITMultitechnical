require("dotenv").config();
const dns = require("dns");
const mongoose = require("mongoose");
const Project = require("./models/Project");
const Service = require("./models/Service");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const projects = [
  { title: "Sample Project 1", description: "Replace with a real project description.", imageUrl: "" },
  { title: "Sample Project 2", description: "Replace with a real project description.", imageUrl: "" },
];

const services = [
  { title: "Web Development", description: "MERN stack web applications.", iconUrl: "" },
  { title: "IT Training", description: "Professional IT courses and training.", iconUrl: "" },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Project.deleteMany({});
    await Service.deleteMany({});
    await Project.insertMany(projects);
    await Service.insertMany(services);
    console.log("Projects and Services seeded successfully.");
    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exit(1);
  }
}

seed();