const pool = require("../config/database");

const initializeDatabase = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS tasks (
            id SERIAL PRIMARY KEY,
            title TEXT NOT NULL,
            done BOOLEAN DEFAULT FALSE
        )
    `);

    const result = await pool.query(
        "SELECT COUNT(*) FROM tasks"
    );

    if (Number(result.rows[0].count) === 0) {
        await pool.query(`
            INSERT INTO tasks (title, done)
            VALUES
                ('Learn Node.js', false),
                ('Learn PostgreSQL', false),
                ('Build REST API', true)
        `);
    }

    console.log("Tasks table initialized");
};


const getAllTasks = async () => {
    const result = await pool.query(
        "SELECT * FROM tasks ORDER BY id"
    );

    return result.rows;
};

const getTaskById = async (id) => {
    const result = await pool.query(
        "SELECT * FROM tasks WHERE id = $1",
        [id]
    );

    return result.rows[0] || null;
};

const createTask = async (title) => {
    const result = await pool.query(
        "INSERT INTO tasks (title, done) VALUES ($1, $2) RETURNING *",
        [title, false]
    );

    return result.rows[0];
};

const updateTask = async (id, title, done) => {
    const result = await pool.query(
        "UPDATE tasks SET title = $1, done = $2 WHERE id = $3 RETURNING *",
        [title, done, id]
    );

    return result.rows[0] || null;
};

const deleteTask = async (id) => {
    const result = await pool.query(
        "DELETE FROM tasks WHERE id = $1 RETURNING *",
        [id]
    );

    return result.rows[0] || null;
};


module.exports = {
    initializeDatabase,
    getAllTasks,
    getTaskById, updateTask ,deleteTask,  createTask
};