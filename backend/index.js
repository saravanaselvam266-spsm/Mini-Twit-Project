import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routers/user.routers.js";
import postRoutes from "./routers/post.routers.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Request logger (helpful for debugging)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// MongoDB connection
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/mini-twit";

mongoose
  .connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
    tlsAllowInvalidCertificates: true, // Often helps with SSL alert 80
    family: 4, // Forces IPv4 (solves many Atlas connection issues on Windows)
  })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    console.log("--- TROUBLESHOOTING ---");
    console.log("1. Check if your IP is whitelisted in MongoDB Atlas.");
    console.log('2. Try using the "mongodb+srv://" connection string format.');
  });

// Routes
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
