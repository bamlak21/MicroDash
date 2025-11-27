import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { config } from "./config/index";
import { connectDB } from "./config/db";
import { swaggerSpec } from "./config/swaggerConfig";
import authRoutes from "./routes/auth.route";
import dashboardRoute from "./routes/dashboard.route";
import widgetRoute from "./routes/widget.route";

// Initialize express app
const app = express();

// Middleware
app.use(
  cors({
    origin: "https://micro.bamlak.dev",
    credentials: true,
  })
); // Enable CORS
app.use(express.json()); // Parse JSON requests

// Connect to DB
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoute);
app.use("/api/widget", widgetRoute);

// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Start server
const PORT = config.port || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
