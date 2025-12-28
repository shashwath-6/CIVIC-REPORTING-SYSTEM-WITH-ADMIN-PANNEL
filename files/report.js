const express = require("express");
const multer = require("multer");
const { Pool } = require("pg");
const cloudinary = require("cloudinary").v2;
const streamifier = require("streamifier");

const router = express.Router();

// --- PostgreSQL connection ---
const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "civi_report",   // ✅ same as in index.js
    password: "lamplead@1",
    port: 4000,
});

// --- Cloudinary config ---
cloudinary.config({
    cloud_name: "dltbil4wv",
    api_key: "574916641418464",
    api_secret: "f1iAvobk1JXkiD1L-dm8ipsxzsU",
});

// --- Multer setup ---
const storage = multer.memoryStorage();
const upload = multer({ storage });

// --- Upload Route ---
router.post("/upload", upload.single("photo"), async (req, res) => {
    try {
        const { name, email, phone, description, priority } = req.body;

        if (!req.file) {
            return res.status(400).json({ error: "Photo file is required" });
        }

        // Upload photo to Cloudinary
        const result = await new Promise((resolve, reject) => {
            let stream = cloudinary.uploader.upload_stream(
                (error, uploadResult) => {
                    if (uploadResult) resolve(uploadResult);
                    else reject(error);
                }
            );
            streamifier.createReadStream(req.file.buffer).pipe(stream);
        });

        // Insert metadata into PostgreSQL
        const query = `
            INSERT INTO reports (name, email, phone, description, priority)
            VALUES ($1, $2, $3, $4, $5) RETURNING id
        `;
        const values = [name, email, phone, description, priority];
        const dbRes = await pool.query(query, values);

        res.json({
            success: true,
            id: dbRes.rows[0].id,
            url: result.secure_url,
        });
    } catch (err) {
        console.error("❌ Upload error:", err);
        res.status(500).json({ error: "Upload failed", details: err.message });
    }
});

module.exports = router;
