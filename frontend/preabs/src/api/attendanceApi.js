import axios from "axios";

const API_URL = "/api/attendance";

// Mark attendance
export const markAttendance = async (attendanceData) => {
  const { data } = await axios.post(`${API_URL}`, attendanceData);
  return data;
};

// Get daily report
export const getDailyReport = async (date) => {
  const { data } = await axios.get(`${API_URL}/daily`, { params: { date } });
  return data;
};

// Get monthly report
export const getMonthlyReport = async (month) => {
  const { data } = await axios.get(`${API_URL}/monthly`, { params: { month } });
  return data;
};
