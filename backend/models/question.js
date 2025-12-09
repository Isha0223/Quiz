import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema({
  section: { type: String, required: true },  
  // HTML, CSS, JS, Python (we use "section" to match your backend route)

  type: { type: String, required: true }, 
  // must be one of:
  // fill_in_blank, multiple_choice, drag_drop, poll, open_ended, dropdown

  question: { type: String, required: true },

  // MCQ / Poll / Dropdown
  options: { type: [String], default: [] },

  // Correct Answer (MCQ, Fill blank, Dropdown)
  correctAnswer: { type: String, default: "" },

  // Drag & Drop
  pairs: {
    type: [
      {
        drag: String,
        drop: String
      }
    ],
    default: []
  },

  // Open ended
  answerType: { type: String, default: "text" }
});

export default mongoose.model("Question", QuestionSchema);
