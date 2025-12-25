const express = require("express");
const pool = require("../db");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

// CREATE TASK

router.post("/", auth, async (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.id;

  const result = await pool.query(
    `INSERT INTO tasks (title, description, user_id)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [title, description, userId]
  );

  res.json(result.rows[0]);
});


// GET TASKS

router.get("/", auth, async (req, res) => {
  const userId = req.user.id;

  const result = await pool.query(
    "SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC",
    [userId]
  );

  res.json(result.rows);
});


module.exports = router;


// MARK TASK AS COMPLETED

router.patch("/:id/complete", auth, async (req, res) => {
  const taskId = req.params.id;
  const userId = req.user.id;

  const result = await pool.query(
    "UPDATE tasks SET status = 'Completed' WHERE id = $1 AND user_id = $2 RETURNING *",
    [taskId, userId]
  );

  res.json(result.rows[0]);
});


// DELETE TASK

router.delete("/:id", auth, async (req, res) => {
  const taskId = req.params.id;
  const userId = req.user.id;

  const result = await pool.query(
    "DELETE FROM tasks WHERE id = $1 AND user_id = $2",
    [taskId, userId]
  );

  res.json({ message: "Task deleted" });
});

