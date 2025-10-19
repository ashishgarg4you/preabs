import express from "express";
import {
  markAttendance,
  getDailyReport,
  getMonthlyReport,
} from "../controllers/attendanceController.js";

const router = express.Router();

// POST /api/attendance → mark present
router.post("/", markAttendance);

// GET /api/attendance/daily?date=YYYY-MM-DD → daily report
router.get("/daily", getDailyReport);

// GET /api/attendance/monthly?month=YYYY-MM → monthly report
router.get("/monthly", getMonthlyReport);

export default router;
