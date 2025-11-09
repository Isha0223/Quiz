import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import questionRoutes from "./routes/questionRoutes.js";

dotenv.config();

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/quizdb";

mongoose
  .connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected successfully!"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err.message));

// ✅ API Routes
app.use("/api/questions", questionRoutes);

// ✅ Serve React frontend build (IMPORTANT FIX)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Replace `frontend/build` with your actual React build path
const buildPath = path.join(__dirname, "../frontend/build");
app.use(express.static(buildPath));

// All unknown routes → React index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
