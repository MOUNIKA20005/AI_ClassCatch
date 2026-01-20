import mongoose from "mongoose";

const ClassSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  date: { type: Date, required: true },
  link: { type: String }, // live link or recording
  status: { type: String, enum: ["upcoming", "live", "completed"], default: "upcoming" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.model("Class", ClassSchema);
