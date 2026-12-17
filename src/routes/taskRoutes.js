const express = require("express");
const router = express.Router();

const {
    createTask,
    updateTask,
    deleteTask,
    getAllTasks,
    getTaskById
} = require("../repositories/taskRepository");

router.get("/", async (req, res) => {
    try {
        const tasks = await getAllTasks();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

router.post("/", async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({ error: "Title is required" });
        }

        const task = await createTask(title.trim());
        res.status(201).json(task);

    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: "Invalid task ID" });
        }

        const task = await getTaskById(id);

        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { title, done } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: "Invalid task ID" });
        }

        if (
            (title !== undefined && (typeof title !== "string" || !title.trim())) ||
            (done !== undefined && typeof done !== "boolean") ||
            (title === undefined && done === undefined)
        ) {
            return res.status(400).json({ error: "Invalid update data" });
        }

        const existing = await getTaskById(id);

        if (!existing) {
            return res.status(404).json({ error: "Task not found" });
        }

        const updated = await updateTask(
            id,
            title === undefined ? existing.title : title.trim(),
            done === undefined ? existing.done : done
        );

        res.status(200).json(updated);

    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: "Invalid task ID" });
        }

        const deleted = await deleteTask(id);

        if (!deleted) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.status(204).send();

    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router;