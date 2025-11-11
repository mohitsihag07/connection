import React from "react";
import { Navbar as BsNavbar, Container } from "react-bootstrap";

const Navbar = () => {
  return (
    <BsNavbar bg="light" className="shadow-sm mb-4">
      <Container fluid>
        <h5 className="mb-0 fw-bold text-dark">Connection System</h5>
        <div className="d-flex align-items-center">
          <span className="me-3 text-secondary">Admin</span>
          <img
            src="https://via.placeholder.com/35"
            alt="profile"
            className="rounded-circle border"
          />
        </div>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;
