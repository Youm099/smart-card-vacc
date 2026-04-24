import { useState } from "react";
import {
  Layout,
  Users,
  Calendar,
  Search,
  Camera,
  UserPlus,
} from "lucide-react";
import "./Dashboard.css"; // Import the CSS file we created above

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("DASHBOARD");

  const patients = [
    {
      id: "001",
      name: "Alioune Diouf",
      dueDate: "20/11/2025",
      status: "completed",
    },
    { id: "002", name: "Absa Dieng", dueDate: "20/11/2025", status: "due" },
    { id: "003", name: "Sokhna Ba", dueDate: "20/11/2025", status: "overdue" },
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="top-header">
        <div className="logo">GA</div>
        <div className="search-container">
          <Search
            className="search-icon"
            size={18}
            style={{
              position: "absolute",
              left: "12px",
              top: "12px",
              color: "#94a3b8",
            }}
          />
          <input type="text" placeholder="SEARCH..." className="search-input" />
        </div>
        <div className="user-profile">
          <strong>Amina DIAGNE</strong>
        </div>
      </header>

      {/* Tabs */}
      <nav className="nav-tabs">
        <button
          className={`nav-btn ${activeTab === "DASHBOARD" ? "active" : ""}`}
          onClick={() => setActiveTab("DASHBOARD")}
        >
          <Layout size={18} /> DASHBOARD
        </button>
        <button
          className={`nav-btn ${activeTab === "LIST" ? "active" : ""}`}
          onClick={() => setActiveTab("LIST")}
        >
          <Users size={18} /> LIST OF PATIENTS
        </button>
      </nav>

      {/* Banner Area */}
      <div className="main-grid">
        <div className="scan-card">
          <Camera size={48} color="#cbd5e1" />
          <button
            className="register-btn"
            style={{ backgroundColor: "#1e1b4b", color: "white" }}
          >
            SCAN
          </button>
        </div>

        <div className="welcome-banner">
          <div>
            <h1>HELLO, AMINA !</h1>
            <p>Nurse - Hopital FANN</p>
            <button className="register-btn">
              <UserPlus size={18} style={{ marginRight: "8px" }} /> REGISTER
              PATIENT
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card" style={{ backgroundColor: "#dcfce7" }}>
          <h2>98</h2>
          <p>Total Patients</p>
        </div>
        <div className="stat-card" style={{ backgroundColor: "#e0e7ff" }}>
          <h2>32</h2>
          <p>Upcoming Appointments</p>
        </div>
        <div className="stat-card" style={{ backgroundColor: "#fce7f3" }}>
          <h2>4</h2>
          <p>Vaccines Due Today</p>
        </div>
      </div>

      {/* Data Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Due Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.dueDate}</td>
                <td>
                  <span
                    className="status-dot"
                    style={{
                      backgroundColor:
                        p.status === "completed"
                          ? "#4ade80"
                          : p.status === "due"
                            ? "#facc15"
                            : "#f87171",
                    }}
                  ></span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
