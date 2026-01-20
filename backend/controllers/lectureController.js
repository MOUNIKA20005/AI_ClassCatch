import Lecture from '../models/Lecture.js';

export const getLectures = async (req, res) => {
  try {
    const lectures = await Lecture.find().sort({ createdAt: -1 });
    res.json(lectures);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching lectures', error: err.message });
  }
};

export const createLecture = async (req, res) => {
  try {
    const { title, subject } = req.body;
    if (!req.file || !title || !subject)
      return res.status(400).json({ message: 'Title, subject, and file are required' });

    const url = `/uploads/lectures/${req.file.filename}`;
    const lecture = new Lecture({
      title,
      subject,
      url,
      createdBy: req.user._id,
    });

    await lecture.save();
    res.status(201).json(lecture);
  } catch (err) {
    res.status(500).json({ message: 'Error creating lecture', error: err.message });
  }
};
