import { Subject } from "../models/subject.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createSubject = asyncHandler(async (req, res) => {
  const { name } = req.body;
  if (!name) throw new ApiError(400, "Subject name is required");

  const subject = await Subject.create({ name, userId: req.user._id });
  res.status(201).json({ success: true, data: subject });
});

export const getSubjects = asyncHandler(async (req, res) => {
  const subjects = await Subject.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, data: subjects });
});

export const updateSubject = asyncHandler(async (req, res) => {
  const { name } = req.body;
  const subject = await Subject.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { name },
    { new: true }
  );
  if (!subject) throw new ApiError(404, "Subject not found");
  res.json({ success: true, data: subject });
});

export const deleteSubject = asyncHandler(async (req, res) => {
  const subject = await Subject.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!subject) throw new ApiError(404, "Subject not found");
  res.json({ success: true, message: "Subject deleted" });
});