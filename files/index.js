const express = require("express");
const path = require("path");
const { Pool } = require("pg");
const bcrypt = require("bcrypt");
const bodyParser = require("body-parser");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// DB connection
const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "civi_report",
    port: 4000,
    password: "lamplead@1",
});

// Routes
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.get("/signup", (req, res) => res.sendFile(path.join(__dirname, "sign_up.html")));
app.get("/chatbot", (req, res) => res.sendFile(path.join(__dirname, "chat_bot.html")));
app.get("/login", (req, res) => res.sendFile(path.join(__dirname, "login.html")));
app.get("/report", (req, res) => res.sendFile(path.join(__dirname, "report.html")));
app.get("/track", (req, res) => res.sendFile(path.join(__dirname, "track.html")));
// Import report.js (API routes)
const reportRoutes = require("./report");
app.use("/report", reportRoutes);

// Signup
app.post("/signup", async (req, res) => {
    const { email, password } = req.body;
    try {
        const checkUser = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
        if (checkUser.rows.length > 0) {
            return res.send("❌ User already exists. Please <a href='/login'>login</a>.");
        }

        const hash = await bcrypt.hash(password, 10);
        await pool.query("INSERT INTO users (email, password_hash) VALUES ($1, $2)", [email, hash]);

        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.send("Error signing up.");
    }
});

// Login
app.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
        if (user.rows.length === 0) {
            return res.send("❌ Invalid credentials. <a href='/login'>Try again</a>.");
        }

        const validPass = await bcrypt.compare(password, user.rows[0].password_hash);
        if (!validPass) {
            return res.send("❌ Wrong password. <a href='/login'>Try again</a>.");
        }

        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.send("Error logging in.");
    }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
