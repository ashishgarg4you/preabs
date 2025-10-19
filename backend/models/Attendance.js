import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
  },
  date: {
    type: String, // YYYY-MM-DD format
    required: true,
  },
  status: {
    type: String,
    enum: ["Present", "Absent"],
    default: "Present",
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Attendance", attendanceSchema);
