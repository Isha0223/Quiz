import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
  username: { type: String, required: true },
  language: { type: String, required: true },
  score: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});

const Result = mongoose.model("Result", resultSchema);

export default Result;
