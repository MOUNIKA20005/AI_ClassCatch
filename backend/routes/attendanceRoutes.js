const express = require("express");
const router = express.Router();

router.post("/mark", (req, res) => {
  res.json({ message: "Attendance marked successfully" });
});

router.post("/absence", (req, res) => {
  const { reason } = req.body;
  res.json({ message: "Absence request submitted", reason });
});

module.exports = router;