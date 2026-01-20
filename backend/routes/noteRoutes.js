import express from "express";
import multer from "multer";
import path from "path";
import Note from "../models/Note.js";

const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/notes");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Upload note
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const { title, teacherId, classId, fileUrl } = req.body;

    const note = await Note.create({
      title,
      teacherId,
      classId,
      filename: req.file ? req.file.filename : null,
      fileUrl: fileUrl || null
    });

    res.status(201).json({ message: "Note uploaded", note });
  } catch (err) {
    res.status(500).json({ message: "Note upload failed", error: err.message });
  }
});

// Get all notes
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });

    const mapped = notes.map(n => ({
      ...n.toObject(),
      fileUrl: n.fileUrl || (n.filename ? `/uploads/notes/${n.filename}`: null)
    }));

    res.json(mapped);
  } catch (err) {
    res.status(500).json({ message: "Error fetching notes" });
  }
});

export default router;
