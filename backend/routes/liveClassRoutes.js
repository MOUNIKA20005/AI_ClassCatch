const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      subject: "DBMS",
      time: "10:00 AM",
      meetLink: "https://meet.google.com/abc-defg-hij"
    },
    {
      subject: "OS",
      time: "2:00 PM",
      meetLink: "https://meet.google.com/os-class"
    }
  ]);
});

module.exports = router;