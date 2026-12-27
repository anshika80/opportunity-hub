import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import healthRoutes from "./src/routes/healthRoutes.js";
import authRoutes from "./src/routes/authRoutes.js";
import opportunityRoutes from "./src/routes/opportunityRoutes.js";


const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL }));

// Allow the server to read JSON data sent in request bodies
app.use(express.json());

// A simple test route to check that the server works
app.get("/", (req, res) => {
  res.json({ message: "OpportunityHub API is running" });
});

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/opportunities", opportunityRoutes);



// Connect to the database first, then start the server
await connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});