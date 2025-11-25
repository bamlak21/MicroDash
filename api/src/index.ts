import express from "express";
import cors from "cors";
import { config } from "./config/index";
import { connectDB } from "./config/db";

// Initialize express app
const app = express();

// Middleware
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON requests

// Connect to DB
connectDB();

// Routes (example)
app.get("/", async (_req, res) => {
  res.send("Server is running!");
});

// Start server
const PORT = config.port || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
