import React from "react";

const ReportFilter = ({ filterDate, setFilterDate, onFilter }) => {
  return (
    <div style={{ marginBottom: "10px" }}>
      <input
        type="date"
        value={filterDate}
        onChange={(e) => setFilterDate(e.target.value)}
        style={{ padding: "5px", marginRight: "10px" }}
      />
      <button onClick={onFilter} style={{ padding: "5px 10px" }}>
        Fetch
      </button>
    </div>
  );
};

export default ReportFilter;
