const mongoose = require("mongoose");
const User = require("../models/user");
const Task = require("../models/tasks");

const PRIORITIES = ["high", "medium", "low"];

const normalizePriority = (priority) => {
  if (priority === undefined || priority === null || priority === "") return null;
  return String(priority).trim().toLowerCase();
};

const buildTaskFilter = (priority) => {
  const filter = {};
  if (priority) filter.priority = priority;
  return filter;
};

exports.createTask = async (req, res) => {
  try {
    const { taskName, taskDescription, assignTo } = req.body;
    const priority = normalizePriority(req.body.priority);

    if (!taskName || !taskDescription || !priority || !assignTo) {
      return res.status(400).json({
        success: false,
        message: "Please provide taskName, taskDescription, priority and assignTo",
      });
    }

    if (!PRIORITIES.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority. Use High, Medium or Low",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(assignTo)) {
      return res.status(400).json({ success: false, message: "Invalid assigned user ID" });
    }

    const checkUser = await User.findById(assignTo);
    if (!checkUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    if (checkUser.status === false) {
      return res.status(400).json({ success: false, message: "User is inactive" });
    }

    const createdTask = await Task.create({
      title: taskName,
      description: taskDescription,
      priority,
      assignedTo: assignTo,
      ...(req.currentUser ? { assignedBy: req.currentUser._id } : {}),
    });

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: createdTask,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: return every task, optionally filtered by priority.
exports.getAdminTasks = async (req, res) => {
  try {
    const priority = normalizePriority(req.query.priority);
    if (priority && !PRIORITIES.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority. Allowed values: High, Medium, Low",
      });
    }

    const tasks = await Task.find(buildTaskFilter(priority))
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1, _id: -1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      filter: { priority: priority || "all" },
      data: tasks,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// User: return only tasks assigned to the authenticated (header-identified) user.
exports.getUserTasks = async (req, res) => {
  try {
    const priority = normalizePriority(req.query.priority);
    if (priority && !PRIORITIES.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority. Allowed values: High, Medium, Low",
      });
    }

    const filter = {
      assignedTo: req.currentUser._id,
      ...buildTaskFilter(priority),
    };
    const tasks = await Task.find(filter)
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1, _id: -1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      filter: { priority: priority || "all" },
      data: tasks,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
