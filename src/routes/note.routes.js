

// module.exports = router;
const express = require("express");
const router = express.Router();
const pool = require("../db");
const auth = require("../middleware/auth.middleware");

// CREATE NOTE
router.post("/:taskId", auth, async (req, res) => {
  const { taskId } = req.params;
  const { text } = req.body;
  const userId = req.user.id; // now this WILL exist

  try {
    const result = await pool.query(
      "INSERT INTO notes (task_id, user_id, text) VALUES ($1, $2, $3) RETURNING *",
      [taskId, userId, text]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET NOTES FOR A TASK
router.get("/:taskId", auth, async (req, res) => {
  const { taskId } = req.params;

  try {
    const result = await pool.query(
      "SELECT * FROM notes WHERE task_id = $1 ORDER BY created_at DESC",
      [taskId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
  
module.exports = router;
