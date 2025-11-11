import React from "react";
import { Nav } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  return (
    <div
      className="bg-dark text-white p-3 position-fixed d-flex flex-column"
      style={{ width: "250px", height: "100vh" }}
    >
      <h4 className="text-center mb-4">Admin Panel</h4>
      <Nav className="flex-column">
        <Link
          to="/dashboard"
          className={`text-white mb-2 text-decoration-none ${
            location.pathname === "/dashboard" ? "fw-bold text-info" : ""
          }`}
        >
          📊 Dashboard
        </Link>

        <Link
          to="/users"
          className={`text-white mb-2 text-decoration-none ${
            location.pathname === "/users" ? "fw-bold text-info" : ""
          }`}
        >
          👨‍💼 Users
        </Link>

        <Link
          to="/"
          className="text-white text-decoration-none mt-auto"
        >
          🚪 Logout
        </Link>
      </Nav>
    </div>
  );
};

export default Sidebar;
