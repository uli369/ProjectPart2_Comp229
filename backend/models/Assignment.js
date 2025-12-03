// Assignment model for StudyTrack (main CRUD object)

import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    courseCode: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    dueDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["Not Started", "In Progress", "Completed"],
      default: "Not Started",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // each assignment belongs to a user
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

const Assignment = mongoose.model("Assignment", assignmentSchema);

export default Assignment;
