import React, { useState } from "react";
import { getDailyReport } from "../api/attendanceApi";
import AttendanceTable from "../components/AttendanceTable";
import ReportFilter from "../components/ReportFilter";

const DailyReport = () => {
  const [filterDate, setFilterDate] = useState("");
  const [data, setData] = useState([]);

  const handleFilter = async () => {
    if (!filterDate) return alert("Select a date");
    try {
      const records = await getDailyReport(filterDate);
      setData(records);
    } catch (err) {
      alert(err.response?.data?.message || "Error fetching daily report");
    }
  };

  return (
    <div>
      <h2>Daily Report</h2>
      <ReportFilter filterDate={filterDate} setFilterDate={setFilterDate} onFilter={handleFilter} />
      <AttendanceTable data={data} />
    </div>
  );
};

export default DailyReport;
