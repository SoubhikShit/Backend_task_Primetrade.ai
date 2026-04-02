const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");

const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({
    ...req.body,
    owner: req.user._id
  });

  res.status(201).json({
    success: true,
    message: "Task created",
    data: task
  });
});

const getTasks = asyncHandler(async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { owner: req.user._id };
  const tasks = await Task.find(filter).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    results: tasks.length,
    data: tasks
  });
});

const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    throw new ApiError("Task not found", 404);
  }

  if (req.user.role !== "admin" && task.owner.toString() !== req.user._id.toString()) {
    throw new ApiError("Forbidden: cannot access this task", 403);
  }

  res.status(200).json({
    success: true,
    data: task
  });
});

const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    throw new ApiError("Task not found", 404);
  }

  if (req.user.role !== "admin" && task.owner.toString() !== req.user._id.toString()) {
    throw new ApiError("Forbidden: cannot update this task", 403);
  }

  Object.assign(task, req.body);
  await task.save();

  res.status(200).json({
    success: true,
    message: "Task updated",
    data: task
  });
});

const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    throw new ApiError("Task not found", 404);
  }

  if (req.user.role !== "admin" && task.owner.toString() !== req.user._id.toString()) {
    throw new ApiError("Forbidden: cannot delete this task", 403);
  }

  await task.deleteOne();

  res.status(200).json({
    success: true,
    message: "Task deleted"
  });
});

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
};
