import express from "express";
import multer from "multer";
import path from "path";
import AbsenceRequest from "../models/AbsenceRequest.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/absence"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// submit absence request
router.post("/request", upload.single("file"), async (req, res) => {
  try {
    const { studentId, classDate, reason } = req.body;
    if (!classDate || !reason) return res.status(400).json({ message: "Missing fields" });

    const file = req.file ? `/uploads/absence/${req.file.filename}` : null;
    const newReq = await AbsenceRequest.create({ studentId, classDate, reason, file });
    res.status(201).json({ message: "Absence request submitted", data: newReq });
  } catch (err) {
    console.error("Absence error:", err);
    res.status(500).json({ message: "Failed to submit request", error: err.message });
  }
});

// list all requests
router.get("/", async (req, res) => {
  try {
    const requests = await AbsenceRequest.find().populate("studentId", "name email").sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: "Error fetching requests", error: err.message });
  }
});

export default router;
