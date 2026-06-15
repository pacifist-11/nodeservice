import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    assignedTo: { type: Number, required: true },
    priority: { type: Number, required: true, default: 2 },
    deadline: { type: String },
    status: { type: Number, required: true, default: 1 },
    createdBy: { type: Number, required: true, default: 1 },
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" },
  }
);

export const Task = mongoose.model("Task", taskSchema);
