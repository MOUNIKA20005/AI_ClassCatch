import mongoose from "mongoose";

const AbsenceRequestSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
  classDate: { type: Date, required: true },
  reason: { type: String, required: true },
  file: { type: String }, // saved path /uploads/...
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" }
}, { timestamps: true });

export default mongoose.model("AbsenceRequest", AbsenceRequestSchema);
