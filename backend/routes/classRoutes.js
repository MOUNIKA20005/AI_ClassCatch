const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      subject: "DBMS",
      date: "10 Sept 2025 - 10:00 AM",
      link: "https://meet.google.com/demo-dbms"
    },
    {
      subject: "OS",
      date: "11 Sept 2025 - 2:00 PM",
      link: "https://meet.google.com/demo-os"
    }
  ]);
});

module.exports = router;