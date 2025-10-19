import Attendance from "../models/Attendance.js";

// Mark attendance
export const markAttendance = async (req, res) => {
  try {
    const { userName, date, status } = req.body;

    // Prevent duplicate marking for same user and date
    const existing = await Attendance.findOne({ userName, date });
    if (existing) return res.status(400).json({ message: "Already marked for this date" });

    const record = new Attendance({ userName, date, status });
    await record.save();

    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get daily report
export const getDailyReport = async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) return res.status(400).json({ message: "Date is required" });

    const records = await Attendance.find({ date });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get monthly report
export const getMonthlyReport = async (req, res) => {
  try {
    const { month } = req.query; // format: YYYY-MM
    if (!month) return res.status(400).json({ message: "Month is required" });

    const records = await Attendance.find({ date: { $regex: `^${month}` } });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
