import express from "express";
import multer from "multer";
import path from "path";
import Lecture from "../models/Lecture.js";

const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/lectures");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Upload lecture
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const { title, teacherId, classId, videoUrl } = req.body;

    const lecture = await Lecture.create({
      title,
      teacherId,
      classId,
      filename: req.file ? req.file.filename : null,
      videoUrl: videoUrl || null
    });

    res.status(201).json({ message: "Lecture uploaded", lecture });
  } catch (err) {
    res.status(500).json({ message: "Lecture upload failed", error: err.message });
  }
});

// Get all lectures
router.get("/", async (req, res) => {
  try {
    const lectures = await Lecture.find().sort({ createdAt: -1 });

    const mapped = lectures.map(l => ({
      ...l.toObject(),
      videoUrl: l.videoUrl || (l.filename ? `/uploads/lectures/${l.filename}` : null)
    }));

    res.json(mapped);
  } catch (err) {
    res.status(500).json({ message: "Error fetching lectures" });
  }
});

export default router;
