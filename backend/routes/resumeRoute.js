import express from "express";
import {
  createResume,
  getUserResume,
  getResumeById,
  updateResume,
  deleteResume,
} from "../controllers/resumeController.js";

import { verifyToken } from "../middleware/authMiddleware.js"; // ✅ Middleware to check user authentication

const router = express.Router();

// ---------------- ROUTES ----------------

// Create a new resume
router.post("/create", verifyToken, createResume);

// Get all resumes of the logged-in user
router.get("/", verifyToken, getUserResume);

// Get a single resume by ID
router.get("/:id", verifyToken, getResumeById);

// Update an existing resume
router.put("/:id", verifyToken, updateResume);

// Delete a resume by ID
router.delete("/:id", verifyToken, deleteResume);

export default router;
