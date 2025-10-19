import React, { useState } from "react";
import { markAttendance } from "../api/attendanceApi";
import MarkAttendanceButton from "../components/MarkAttendanceButton";

const MarkAttendance = () => {
  const [userName, setUserName] = useState("");
  const [message, setMessage] = useState("");

  const handleMark = async () => {
    if (!userName) return alert("Enter your name");

    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
    try {
      await markAttendance({ userName, date: today, status: "Present" });
      setMessage(`✅ ${userName} marked Present on ${today}`);
      setUserName(""); // clear input
    } catch (err) {
      setMessage(err.response?.data?.message || "Error marking attendance");
    }
  };

  return (
    <div>
      <h2>Mark Attendance</h2>
      <input
        type="text"
        placeholder="Your Name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />
      <MarkAttendanceButton onMark={handleMark} />
      {message && <p>{message}</p>}
    </div>
  );
};

export default MarkAttendance;
