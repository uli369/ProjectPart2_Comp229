// Routes for CRUD operations on assignments

import express from "express";
import {
  createAssignment,
  getAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
} from "../controllers/assignmentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// All assignment routes are protected (user must be logged in)
router.post("/", protect, createAssignment);          // POST /api/assignments
router.get("/", protect, getAssignments);             // GET  /api/assignments
router.get("/:id", protect, getAssignmentById);       // GET  /api/assignments/:id
router.put("/:id", protect, updateAssignment);        // PUT  /api/assignments/:id
router.delete("/:id", protect, deleteAssignment);     // DELETE /api/assignments/:id

export default router;
