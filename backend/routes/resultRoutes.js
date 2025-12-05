import express from "express";
import Result from "../models/Result.js";  // We'll define this model next

const router = express.Router();

// ✅ POST – Save quiz result
router.post("/", async (req, res) => {
  try {
    const { username, language, score } = req.body;
    const newResult = new Result({ username, language, score });
    await newResult.save();
    res.status(201).json({ message: "Result saved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error saving result", error });
  }
});

// ✅ GET – Fetch all results
router.get("/", async (req, res) => {
  try {
    const results = await Result.find();
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: "Error fetching results", error });
  }
});

export default router;
