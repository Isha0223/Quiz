import express from "express";
import Feedback from "../models/feedback.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const fb = new Feedback(req.body);
    await fb.save();
    res.json({ message: "Feedback saved!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save feedback" });
  }
});

export default router;
