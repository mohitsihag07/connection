import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAdmins: 0,
    totalNormalUsers: 0,
    recentUsers: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:1122/admin/dashboardStats");
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
      }}
    >
      {/* ===== Top Navbar ===== */}
      <nav className="navbar navbar-light bg-white shadow-sm px-4 d-flex justify-content-between align-items-center">
        <h4 className="mb-0">Dashboard</h4>
        <div>
          <span className="me-3 text-secondary">Welcome, Admin 👋</span>
          <Button variant="outline-danger" size="sm">
            Logout
          </Button>
        </div>
      </nav>

      {/* ===== Main Content ===== */}
      <div className="container-fluid py-4">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary mb-3"></div>
            <p>Loading dashboard data...</p>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="row g-4">
              <div className="col-md-4">
                <Card className="shadow-sm border-0 rounded-3">
                  <Card.Body>
                    <h6 className="text-muted">Total Users</h6>
                    <h3>{stats.totalUsers}</h3>
                  </Card.Body>
                </Card>
              </div>
              <div className="col-md-4">
                <Card className="shadow-sm border-0 rounded-3">
                  <Card.Body>
                    <h6 className="text-muted">Admins</h6>
                    <h3>{stats.totalAdmins}</h3>
                  </Card.Body>
                </Card>
              </div>
              <div className="col-md-4">
                <Card className="shadow-sm border-0 rounded-3">
                  <Card.Body>
                    <h6 className="text-muted">Normal Users</h6>
                    <h3>{stats.totalNormalUsers}</h3>
                  </Card.Body>
                </Card>
              </div>
            </div>

            {/* Recent Users Table */}
            <div className="mt-5">
              <h5 className="mb-3">Recent Registered Users</h5>
              <div className="table-responsive shadow-sm bg-white rounded-3">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Joined On</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentUsers.map((u, i) => (
                      <tr key={u.id}>
                        <td>{i + 1}</td>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>
                          {u.role === 1 ? (
                            <span className="badge bg-success">Admin</span>
                          ) : (
                            <span className="badge bg-primary">User</span>
                          )}
                        </td>
                        <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
