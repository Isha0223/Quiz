import express from "express";
import { authUser } from "../controllers/authController.js";

const router = express.Router();

// Single route to handle both signup and login
router.post("/auth", authUser);

export default router;
