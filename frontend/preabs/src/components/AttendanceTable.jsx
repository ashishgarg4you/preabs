import React from "react";

const AttendanceTable = ({ data }) => {
  if (!data || data.length === 0) return <p>No records found.</p>;

  return (
    <table border="1" cellPadding="10" style={{ width: "100%", marginTop: "20px" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Date</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {data.map((record) => (
          <tr key={record._id}>
            <td>{record.userName}</td>
            <td>{record.date}</td>
            <td>{record.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default AttendanceTable;
