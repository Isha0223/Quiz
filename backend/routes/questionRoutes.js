import express from "express";
import { 
  getQuestionsByLanguage, 
  getQuestionsByType 
} from "../controllers/questionController.js";

const router = express.Router();

router.get("/questions/:language", getQuestionsByLanguage);
router.get("/questions/:language/:type", getQuestionsByType);

export default router;
