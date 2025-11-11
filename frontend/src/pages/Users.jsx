import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    mobile: "",
    role: 0, 
  });

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:1122/admin/viewAllUser");
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.post("http://localhost:1122/admin/deleteUser", { id });
      setUsers(users.filter((u) => u.id !== id));
      alert("User deleted successfully!");
    } catch (err) {
      console.error("Error deleting user:", err);
      alert("Failed to delete user!");
    }
  };

  // View user info
  const handleView = (user) => {
    alert(`👤 User Info:\n\nName: ${user.name}\nEmail: ${user.email}\nRole: ${
      user.role === 1 ? "Admin" : "User"
    }\nAge: ${user.age}\nMobile: ${user.mobile}`);
  };

  // Toggle create form
  const toggleForm = () => setShowForm(!showForm);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewUser({ ...newUser, [name]: value });
  };

  // Create user
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:1122/admin/createUser", newUser);
      setUsers([...users, res.data]);
      setShowForm(false);
      alert("✅ User created successfully!");
      setNewUser({ name: "", email: "", password: "", age: "", mobile: "", role: 0 });
    } catch (err) {
      console.error("Error creating user:", err);
      alert("❌ Failed to create user!");
    }
  };

  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">👨‍💼 Users List</h4>
        <button className="btn btn-success btn-sm px-3" onClick={toggleForm}>
          {showForm ? "✖ Cancel" : "➕ Create User"}
        </button>
      </div>

      {/* Create User Form */}
      {showForm && (
        <div className="card shadow-sm border-0 rounded-4 mb-4">
          <div className="card-body">
            <h5 className="fw-bold mb-3">🧾 Create New User</h5>
            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={newUser.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={newUser.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={newUser.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Age</label>
                <input
                  type="number"
                  name="age"
                  className="form-control"
                  value={newUser.age}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Mobile</label>
                <input
                  type="text"
                  name="mobile"
                  className="form-control"
                  value={newUser.mobile}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Role</label>
                <select
                  name="role"
                  className="form-select"
                  value={newUser}
                  onChange={handleChange}
                >
                  <option value={0}>User</option>
                
                </select>
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-primary px-4">
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary mb-3" role="status"></div>
              <p>Loading users...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-4 text-muted">No users found.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Age</th>
                    <th>Mobile</th>
                    <th>Created At</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, index) => (
                    <tr key={user.id}>
                      <td>{index + 1}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        {user.role === 1 ? (
                          <span className="badge bg-success">Admin</span>
                        ) : (
                          <span className="badge bg-primary">User</span>
                        )}
                      </td>
                      <td>{user.age}</td>
                      <td>{user.mobile}</td>
                      <td>{new Date(user.createdAt).toLocaleDateString("en-IN")}</td>
                      <td>
                        {user.role !== 1 && (
                          <>
                            <button
                              className="btn btn-info btn-sm me-2"
                              onClick={() => handleView(user)}
                            >
                              👁 View
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(user.id)}
                            >
                              🗑 Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Users;
