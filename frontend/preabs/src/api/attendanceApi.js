// import axios from "axios";

// const API_URL = "https://preabs.onrender.com"; // deployed backend

// export const markAttendance = (data) =>
//   axios.post(`${API_URL}/api/attendance/mark`, data);

// export const getDailyReport = (date) =>
//   axios.get(`${API_URL}/api/attendance/daily?date=${date}`);

// export const getMonthlyReport = (month) =>
//   axios.get(`${API_URL}/api/attendance/monthly?month=${month}`);


import axios from "axios";

const API_URL = "https://preabs.onrender.com"; // ✅ deployed backend URL

export const markAttendance = (data) =>
  axios.post(`${API_URL}/api/attendance`, data);

export const getDailyReport = (date) =>
  axios.get(`${API_URL}/api/attendance/daily?date=${date}`);

export const getMonthlyReport = (month) =>
  axios.get(`${API_URL}/api/attendance/monthly?month=${month}`);
