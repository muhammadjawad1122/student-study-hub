import { Task } from "../models/task.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createTask = asyncHandler(async (req, res) => {
  const { title, dueDate } = req.body;
  if (!title) throw new ApiError(400, "Task title is required");

  const task = await Task.create({
    title,
    dueDate: dueDate || null,
    userId: req.user._id,
  });
  res.status(201).json({ success: true, data: task });
});

export const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, data: tasks });
});

export const updateTask = asyncHandler(async (req, res) => {
  const { title, dueDate, completed } = req.body;
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { title, dueDate, completed },
    { new: true }
  );
  if (!task) throw new ApiError(404, "Task not found");
  res.json({ success: true, data: task });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!task) throw new ApiError(404, "Task not found");
  res.json({ success: true, message: "Task deleted" });
});