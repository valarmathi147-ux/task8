const express = require("express");
const {
  createTask,
  getAdminTasks,
  getUserTasks,
} = require("../controllers/taskController");
const { requireRole } = require("../middleware/roleAuth");

const router = express.Router();

// Existing task creation endpoint is preserved.
router.post("/createTask", createTask);

// Priority-filtered task listing endpoints.
router.get("/admin/tasks", requireRole("admin"), getAdminTasks);
router.get("/user/tasks", requireRole("user"), getUserTasks);

module.exports = router;
