import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  const linkStyle = ({ isActive }) => ({
    marginRight: "15px",
    textDecoration: "none",
    color: isActive ? "#4caf50" : "#333",
    fontWeight: isActive ? "bold" : "normal",
  });

  return (
    <nav style={{ padding: "10px 20px", borderBottom: "1px solid #ccc" }}>
      {user ? (
        <>
          <NavLink to="/" style={linkStyle}>
            Dashboard
          </NavLink>
          <NavLink to="/mark" style={linkStyle}>
            Mark Attendance
          </NavLink>
          {user.role === "manager" && (
            <>
              <NavLink to="/daily" style={linkStyle}>
                Daily Report
              </NavLink>
              <NavLink to="/monthly" style={linkStyle}>
                Monthly Report
              </NavLink>
            </>
          )}
          <button
            onClick={logout}
            style={{ marginLeft: "20px", padding: "2px 8px", cursor: "pointer" }}
          >
            Logout
          </button>
        </>
      ) : (
        <NavLink to="/login" style={linkStyle}>
          Login
        </NavLink>
      )}
    </nav>
  );
};

export default Navbar;
