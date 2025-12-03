// Handles CRUD operations for StudyTrack assignments

import Assignment from "../models/Assignment.js";

// POST /api/assignments
// Create a new assignment for the logged-in user
export const createAssignment = async (req, res) => {
  try {
    const { title, courseCode, description, dueDate, status } = req.body;

    if (!title || !courseCode || !dueDate) {
      return res
        .status(400)
        .json({ message: "Title, course code, and due date are required." });
    }

    const assignment = await Assignment.create({
      title,
      courseCode,
      description,
      dueDate,
      status,
      user: req.user._id, // from authMiddleware
    });

    return res.status(201).json(assignment);
  } catch (error) {
    console.error("Create assignment error:", error.message);
    return res
      .status(500)
      .json({ message: "Server error while creating assignment." });
  }
};

// GET /api/assignments
// Get all assignments for the logged-in user
export const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({ user: req.user._id }).sort({
      dueDate: 1,
    });
    return res.json(assignments);
  } catch (error) {
    console.error("Get assignments error:", error.message);
    return res
      .status(500)
      .json({ message: "Server error while fetching assignments." });
  }
};

// GET /api/assignments/:id
// Get a single assignment by id
export const getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found." });
    }

    return res.json(assignment);
  } catch (error) {
    console.error("Get assignment by id error:", error.message);
    return res.status(500).json({ message: "Server error." });
  }
};

// PUT /api/assignments/:id
// Update an assignment
export const updateAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found." });
    }

    return res.json(assignment);
  } catch (error) {
    console.error("Update assignment error:", error.message);
    return res.status(500).json({ message: "Server error while updating." });
  }
};

// DELETE /api/assignments/:id
// Delete an assignment
export const deleteAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found." });
    }

    return res.json({ message: "Assignment deleted successfully." });
  } catch (error) {
    console.error("Delete assignment error:", error.message);
    return res.status(500).json({ message: "Server error while deleting." });
  }
};
