import { Subject } from "../models/subject.model.js";
import { Note } from "../models/note.model.js";
import { Task } from "../models/task.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDashboardStats = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const totalSubjects = await Subject.countDocuments({ userId });
  const totalNotes = await Note.countDocuments({ userId });
  const totalTasks = await Task.countDocuments({ userId });
  const pendingTasks = await Task.countDocuments({ userId, completed: false });
  const completedTasks = await Task.countDocuments({ userId, completed: true });

  res.json({
    success: true,
    data: {
      totalSubjects,
      totalNotes,
      totalTasks,
      pendingTasks,
      completedTasks,
    },
  });
});