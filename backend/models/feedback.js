import mongoose from "mongoose";

const FeedbackSchema = new mongoose.Schema({
  user: String,
  language: String,
  score: Number,
  total: Number,
  percent: Number,
  feedback: String,
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Feedback", FeedbackSchema);
