import React, { useState } from "react";
import { getMonthlyReport } from "../api/attendanceApi";
import AttendanceTable from "../components/AttendanceTable";

const MonthlyReport = () => {
  const [month, setMonth] = useState("");
  const [data, setData] = useState([]);

  const handleFetch = async () => {
    if (!month) return alert("Select a month");
    try {
      const records = await getMonthlyReport(month);
      setData(records);
    } catch (err) {
      alert(err.response?.data?.message || "Error fetching monthly report");
    }
  };

  return (
    <div>
      <h2>Monthly Report</h2>
      <input
        type="month"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />
      <button onClick={handleFetch} style={{ padding: "5px 10px" }}>
        Fetch
      </button>
      <AttendanceTable data={data} />
    </div>
  );
};

export default MonthlyReport;
