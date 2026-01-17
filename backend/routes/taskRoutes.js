const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  createTask,
  getTasks,
  deleteTask,
  updateTaskStatus,
  updateTask,   // ✅ add
} = require("../controllers/taskController");

// Get all tasks
router.get("/", authMiddleware, getTasks);

// Create task
router.post("/", authMiddleware, createTask);

// ✅ Update full task (Edit Task)
router.put("/:id", authMiddleware, updateTask);

// Update status
router.put("/:id/status", authMiddleware, updateTaskStatus);

// Delete task
router.delete("/:id", authMiddleware, deleteTask);

module.exports = router;
