import "dotenv/config";
import express from "express";
import connectDB from "./src/config/db.js";
import healthRoutes from "./src/routes/healthRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Allow the server to read JSON data sent in request bodies
app.use(express.json());

// A simple test route to check that the server works
app.get("/", (req, res) => {
  res.json({ message: "OpportunityHub API is running" });
});

app.use("/api/health", healthRoutes);

// Connect to the database first, then start the server
await connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});