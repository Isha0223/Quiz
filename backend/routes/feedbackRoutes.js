// routes/feedbackRoutes.js
import express from "express";
import Feedback from "./models/feedback.js";

const router = express.Router();

// ✅ GET: Fetch all feedback
router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ _id: -1 }); // newest first
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching feedback", error });
  }
});

// ✅ POST: Save new feedback
router.post("/", async (req, res) => {
  try {
    const { text, date } = req.body;
    if (!text) return res.status(400).json({ message: "Feedback text is required" });

    const newFeedback = new Feedback({ text, date });
    await newFeedback.save();
    res.status(201).json(newFeedback);
  } catch (error) {
    res.status(500).json({ message: "Error saving feedback", error });
  }
});

export default router;
