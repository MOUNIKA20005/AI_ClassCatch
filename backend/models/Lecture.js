import mongoose from "mongoose";

const LectureSchema = new mongoose.Schema({
  title: { type: String, required: true },
  filename: { type: String }, // saved file name in uploads/lectures
  videoUrl: { type: String }, // optional external url
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" }
}, { timestamps: true });

export default mongoose.model("Lecture", LectureSchema);
