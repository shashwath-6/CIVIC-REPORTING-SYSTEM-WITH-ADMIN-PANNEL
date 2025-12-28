const express = require("express");
const { Pool } = require("pg");
const path = require("path");

const app = express();
const port = 3000;

// PostgreSQL connection
const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "civi_report",
    port: 4000,             // ✅ you customized Postgres to run on 4000
    password: "lamplead@1",
});

// Serve the HTML file
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "track.html"));
});

// API to track reports by email
app.get("/track", async (req, res) => {
    const { email } = req.query;
    try {
        const result = await pool.query(
            `SELECT id, name, description, priority, created_at
       FROM reports
       WHERE email = $1
       ORDER BY created_at DESC`,
            [email]
        );
        res.json(result.rows);
    } catch (err) {
        console.error("Error executing query:", err);
        res.status(500).send("Error fetching reports");
    }
});

// Start server
app.listen(port, () => {
    console.log(`✅ Server running at http://localhost:${port}`);
});
