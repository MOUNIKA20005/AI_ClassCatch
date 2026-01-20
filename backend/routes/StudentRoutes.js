import express from "express";

const router = express.Router();

// Dummy data for now
router.get("/classes", (req, res) => {
  res.json([
    {
      subject: "Maths",
      date: "2025-02-10 10:00 AM",
      link: "https://meet.google.com/abc-defg-hij",
    },
    {
      subject: "Physics",
      date: "2025-02-11 2:00 PM",
      link: "https://meet.google.com/xyz-ijkl-mno",
    },
  ]);
});

router.get("/lectures", (req, res) => {
  res.json([
    {
      title: "Algebra Basics",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
  ]);
});

router.get("/notes", (req, res) => {
  res.json([
    { title: "Unit 1 Notes" },
    { title: "Unit 2 Notes" },
  ]);
});

export default router;
