import express from "express";
import User from "../models/User.js";

const router = express.Router();

// ✅ Get all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password"); // hide password
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
});

// ✅ Approve teacher
router.put("/approve/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "teacher") {
      return res.status(400).json({ message: "Only teachers can be approved" });
    }

    user.isApproved = true;
    await user.save();

    res.json({ message: "Teacher approved successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Error approving teacher", error: error.message });
  }
});

export default router;
