import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  language: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
  question: {
    type: String,
    required: true,
  },
  options: {
    type: [String],
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
});

const Question = mongoose.model("Question", questionSchema);

export default Question;
