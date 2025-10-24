import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import MarkAttendance from "./pages/MarkAttendance";
import DailyReport from "./pages/DailyReport";
import MonthlyReport from "./pages/MonthlyReport";
import Login from "./pages/Login";
import AuthContext from "./context/AuthContext";

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <Navbar />
      <div className="container" style={{ padding: "0 20px" }}>
        <Routes>

          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
<Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
<Route
  path="/mark"
  element={user ? <MarkAttendance /> : <Navigate to="/login" />}
/>
<Route
  path="/daily"
  element={user?.role === "manager" ? <DailyReport /> : <Navigate to="/" />}
/>
<Route
  path="/monthly"
  element={user?.role === "manager" ? <MonthlyReport /> : <Navigate to="/" />}
/>


          {/* <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route
            path="/mark"
            element={user ? <MarkAttendance /> : <Navigate to="/login" />}
          />
          <Route
            path="/daily"
            element={user?.role === "manager" ? <DailyReport /> : <Navigate to="/" />}
          />
          <Route
            path="/monthly"
            element={user?.role === "manager" ? <MonthlyReport /> : <Navigate to="/" />}
          /> */}
        </Routes>
      </div>
    </Router>
  );
} 

export default App;
