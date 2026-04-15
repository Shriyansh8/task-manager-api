const router = require("express").Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const {
    createTask,
    getTasks,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

// ➕ Create Task (User + Admin)
router.post("/", auth, createTask);

// 📄 Get Tasks (User + Admin)
router.get("/", auth, getTasks);

// ✏️ Update Task (Admin Only)
router.put("/:id", auth, role("admin"), updateTask);

// ❌ Delete Task (Admin Only)
router.delete("/:id", auth, role("admin"), deleteTask);

module.exports = router;