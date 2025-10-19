import React from "react";

const MarkAttendanceButton = ({ onMark }) => {
  return (
    <button
      onClick={onMark}
      style={{
        padding: "10px 20px",
        marginTop: "10px",
        backgroundColor: "#4caf50",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      Mark Present
    </button>
  );
};

export default MarkAttendanceButton;
