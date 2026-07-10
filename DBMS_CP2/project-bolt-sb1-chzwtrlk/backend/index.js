import express from "express";
import multer from "multer";
import mysql from "mysql2";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

dotenv.config(); // loads secrets

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ======================
// Multer setup (FIXED: keeps file extension)
// ======================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "uploads";
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname); 
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9) + ext;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

// ======================
// MySQL connection
// ======================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "SAN@10",
  database: "conference",
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

// ======================
// JWT Middleware
// ======================
const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ message: "No token provided" });

  jwt.verify(token, process.env.JWT_SECRET || "defaultsecret", (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid or expired token" });
    req.reviewer = decoded;
    next();
  });
};

// ======================
// Reviewer Registration
// ======================
app.post("/api/reviewer/register", async (req, res) => {
  const { name, email, password, affiliation, expertise } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ message: "Missing required fields" });

  db.query("SELECT * FROM reviewers WHERE email = ?", [email], async (err, rows) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (rows.length > 0)
      return res.status(400).json({ message: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const sql = `
      INSERT INTO reviewers (name, email, password_hash, affiliation, expertise)
      VALUES (?, ?, ?, ?, ?)
    `;
    db.query(sql, [name, email, hashed, affiliation || null, expertise || null], (err2) => {
      if (err2) return res.status(500).json({ message: "Error saving reviewer" });
      res.json({ message: "✅ Reviewer registered successfully" });
    });
  });
});

// ======================
// Reviewer Login
// ======================
app.post("/api/reviewer/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  db.query("SELECT * FROM reviewers WHERE email = ?", [email], async (err, rows) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (!rows.length) return res.status(404).json({ message: "Reviewer not found" });

    const reviewer = rows[0];
    const match = await bcrypt.compare(password, reviewer.password_hash);
    if (!match) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: reviewer.id, name: reviewer.name, email: reviewer.email },
      process.env.JWT_SECRET || "defaultsecret",
      { expiresIn: "2h" }
    );

    res.json({ message: "✅ Login successful", token, reviewer });
  });
});

// ======================
// Paper Submission (FIXED FILE PATH)
// ======================
app.post("/api/submit-paper", upload.single("paper"), (req, res) => {
  const {
    title,
    abstract,
    keywords,
    subjectArea,
    authorName,
    authorEmail,
    authorAffiliation,
    coAuthors,
  } = req.body;

  const file = req.file;
  if (!file) return res.status(400).json({ message: "No file uploaded" });
  if (!title || !authorName || !authorEmail)
    return res.status(400).json({ message: "Missing required fields" });

  const filePath = file.path.replace(/\\/g, "/");

  const sql = `
    INSERT INTO papers 
    (title, author, email, abstract, file_url, keywords, subject_area, affiliation, co_authors) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(
    sql,
    [
      title,
      authorName,
      authorEmail,
      abstract || "",
      filePath,
      keywords || null,
      subjectArea || null,
      authorAffiliation || null,
      coAuthors || null,
    ],
    (err) => {
      if (err) {
        console.error("❌ DB Error:", err);
        return res.status(500).json({ message: "Database error" });
      }
      res.json({ message: "✅ Paper submitted successfully!" });
    }
  );
});

// ======================
// Fetch All Papers
// ======================
app.get("/api/papers", (req, res) => {
  const sql = `
    SELECT id, title, author, email, abstract, file_url, keywords, subject_area, affiliation, co_authors, submitted_at, review_status
    FROM papers ORDER BY submitted_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });

    const updated = results.map((p) => ({
      ...p,
      file_url: `http://localhost:4000/${p.file_url.replace(/\\/g, "/")}`,
    }));

    res.json(updated);
  });
});

// ======================
// Get single paper
// ======================
app.get("/api/papers/:id", (req, res) => {
  const id = req.params.id;
  db.query(
    "SELECT id, title, author, email, abstract, file_url, keywords, subject_area, affiliation, co_authors, submitted_at, review_status FROM papers WHERE id = ?",
    [id],
    (err, rows) => {
      if (err) return res.status(500).json({ message: "Database error" });
      if (!rows.length) return res.status(404).json({ message: "Paper not found" });
      const paper = rows[0];
      paper.file_url = `http://localhost:4000/${paper.file_url.replace(/\\/g, "/")}`;
      res.json(paper);
    }
  );
});

// ======================
// Download paper file
// ======================
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get("/api/papers/:id/download", (req, res) => {
  const id = req.params.id;
  db.query("SELECT file_url, title FROM papers WHERE id = ?", [id], (err, rows) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (!rows.length) return res.status(404).json({ message: "Paper not found" });

    const storedPath = rows[0].file_url.replace(/\\/g, "/");
    const absolute = path.resolve(__dirname, storedPath);
    if (!absolute.startsWith(path.resolve(__dirname, "uploads")))
      return res.status(400).json({ message: "Invalid file path" });

    res.download(absolute, `${rows[0].title}${path.extname(storedPath)}`);
  });
});

// ======================
// Reviews + Email Notify
// ======================
app.post("/api/reviews", verifyToken, (req, res) => {
  const { paper_id, rating, comments, status } = req.body;
  const reviewer = req.reviewer;

  if (!paper_id || !comments)
    return res.status(400).json({ message: "Missing required fields" });

  const insertSql = `
    INSERT INTO reviews (paper_id, reviewer_id, reviewer_name, reviewer_email, rating, comments, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    insertSql,
    [
      paper_id,
      reviewer.id,
      reviewer.name,
      reviewer.email,
      rating || null,
      comments,
      status || "pending",
    ],
    (err) => {
      if (err) return res.status(500).json({ message: "Database error saving review" });

      db.query("UPDATE papers SET review_status = ? WHERE id = ?", ["in_review", paper_id]);

      db.query("SELECT email, title FROM papers WHERE id = ?", [paper_id], (err2, rows2) => {
        if (err2 || !rows2.length)
          return res.status(500).json({ message: "Review saved but email failed" });

        const authorEmail = rows2[0].email;
        const paperTitle = rows2[0].title;

        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        const mailOptions = {
          from: process.env.EMAIL_USER,
          to: authorEmail,
          subject: `Review for your paper: ${paperTitle}`,
          text: `Hello,\n\nYour paper "${paperTitle}" has a new review.\nReviewer: ${reviewer.name}\nRating: ${rating || "N/A"}\nStatus: ${status}\n\nComments:\n${comments}\n\nRegards,\nConference Committee`,
        };

        transporter.sendMail(mailOptions, (mailErr) => {
          if (mailErr)
            return res
              .status(200)
              .json({ message: "Review saved but email failed to send." });
          res.status(200).json({ message: "✅ Review saved and email sent." });
        });
      });
    }
  );
});

// ======================
// Fetch all reviews
// ======================
app.get("/api/reviews", (req, res) => {
  db.query("SELECT * FROM reviews ORDER BY reviewed_at DESC", (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.json(results);
  });
});

// ======================
// Serve uploads
// ======================
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/upload_pic", express.static(path.join(__dirname, "upload_pic"))); 

// ======================================================
//  ✅ SCHEDULE ROUTES (NEW)
// ======================================================

// 👉 Fetch all schedule rows
app.get("/api/schedule", (req, res) => {
  db.query("SELECT * FROM schedule ORDER BY date, time", (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.json(results);
  });
});

// 👉 Fetch single schedule entry
app.get("/api/schedule/:id", (req, res) => {
  const id = req.params.id;
  db.query("SELECT * FROM schedule WHERE id = ?", [id], (err, rows) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (!rows.length) return res.status(404).json({ message: "Not found" });
    res.json(rows[0]);
  });
});

// 👉 Add new schedule row
app.post("/api/schedule/add", (req, res) => {
  const { day, date, time, title, type, speaker, location, duration } = req.body;

  if (!title || !date || !time)
    return res.status(400).json({ message: "Missing required fields" });

  const sql = `
    INSERT INTO schedule (day, date, time, title, type, speaker, location, duration)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [day, date, time, title, type, speaker, location, duration],
    (err) => {
      if (err) return res.status(500).json({ message: "Database error" });
      res.json({ message: "✅ Schedule entry added" });
    }
  );
});

// 👉 Delete schedule item
app.delete("/api/schedule/:id/delete", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM schedule WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.json({ message: "🗑️ Deleted successfully" });
  });
});


app.get("/api/speakers", (req, res) => {
  db.query("SELECT * FROM speakers", (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Database error", error: err });
    }

    // Convert relative image paths to full URLs
    const updated = results.map((s) => ({
      ...s,
      image_url: s.image_url
        ? `http://localhost:4000/${s.image_url}`
        : null,
    }));

    res.json(updated);
  });
});
// ======================
// Start Server
// ======================
app.listen(4000, () => console.log("🚀 Backend running on http://localhost:4000"));
