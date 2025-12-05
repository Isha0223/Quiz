import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  text: String,
  date: String,
});

const Feedback = mongoose.model("Feedback", feedbackSchema);
export default Feedback;
