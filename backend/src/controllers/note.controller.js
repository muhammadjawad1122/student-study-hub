import { Note } from "../models/note.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createNote = asyncHandler(async (req, res) => {
  const { title, content, subjectId } = req.body;
  if (!title || !content) throw new ApiError(400, "Title and content required");

  const note = await Note.create({
    title,
    content,
    subjectId: subjectId || null,
    userId: req.user._id,
  });

  const populated = await Note.findById(note._id).populate("subjectId", "name");

  res.status(201).json({ success: true, data: populated });
});

export const getNotes = asyncHandler(async (req, res) => {
  const notes = await Note.find({ userId: req.user._id })
    .populate("subjectId", "name")
    .sort({ createdAt: -1 });

  res.json({ success: true, data: notes });
});

export const updateNote = asyncHandler(async (req, res) => {
  const { title, content, subjectId } = req.body;

  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { title, content, subjectId: subjectId || null },
    { new: true }
  ).populate("subjectId", "name");

  if (!note) throw new ApiError(404, "Note not found");
  res.json({ success: true, data: note });
});

export const deleteNote = asyncHandler(async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!note) throw new ApiError(404, "Note not found");
  res.json({ success: true, message: "Note deleted" });
});