require("dotenv").config();

const express = require("express");
const pool = require("./config/database");
const { initializeDatabase } = require("./repositories/taskRepository");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(express.json());
app.use("/tasks", taskRoutes);

app.get("/health", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.status(200).json({
            status: "OK",
            database: "connected",
            time: result.rows[0].now
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);

        res.status(500).json({
            status: "ERROR",
            database: "disconnected"
        });
    }
});

const PORT = process.env.PORT || 4002;

const startServer = async () => {
    try {
        await initializeDatabase();

                app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();