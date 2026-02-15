import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger";
import productRoutes from "./routes/products";

const app = express();
const PORT = process.env.PORT || 3000;

// CORS — allow frontend to call the API
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Swagger API docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use("/products", productRoutes);

// Health check
app.get("/", (_req, res) => {
  res.json({ message: "Product API is running. Docs at /api-docs" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger docs at http://localhost:${PORT}/api-docs`);
});
