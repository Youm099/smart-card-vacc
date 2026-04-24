import { useState } from "react";
import {
  Layout,
  Users,
  Calendar,
  Search,
  Camera,
  UserPlus,
  LogIn,
  Bell,
} from "lucide-react";
import "./App.css";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("DASHBOARD");
  const [loggedIn, setLoggedIn] = useState(false);
  const [doctorName, setDoctorName] = useState("");
  const [patients, setPatients] = useState([
    {
      id: "001",
      name: "Alioune Diouf",
      dueDate: "20/11/2025",
      status: "completed",
    },
    { id: "002", name: "Absa Dieng", dueDate: "20/11/2025", status: "due" },
    { id: "003", name: "Sokhna Ba", dueDate: "20/11/2025", status: "overdue" },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [newPatient, setNewPatient] = useState({
    id: "",
    name: "",
    dueDate: "",
    status: "due",
  });
  const [appointment, setAppointment] = useState({ name: "", date: "" });

  // -------------------- Login -------------------
  const handleLogin = () => {
    if (doctorName.trim() === "") {
      alert("Enter your name to log in");
      return;
    }
    setLoggedIn(true);
  };

  // -------------------- Scan -------------------
  const handleScan = () => {
    alert("Simulating card scan...\nPatient data loaded successfully!");
  };

  // -------------------- Register -------------------
  const handleRegister = () => {
    if (!newPatient.id || !newPatient.name || !newPatient.dueDate) {
      alert("Please fill all patient details");
      return;
    }
    setPatients([...patients, newPatient]);
    setNewPatient({ id: "", name: "", dueDate: "", status: "due" });
    alert("Patient registered successfully!");
  };

  // -------------------- Search -------------------
  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // -------------------- Appointment & Notify -------------------
  const handleAppointment = () => {
    if (!appointment.name || !appointment.date) {
      alert("Please fill both patient name and appointment date.");
      return;
    }
    alert(`Appointment set for ${appointment.name} on ${appointment.date}`);
    alert(`Notification sent to ${appointment.name}.`);
    setAppointment({ name: "", date: "" });
  };

  if (!loggedIn) {
    return (
      <div className="login-container">
        <div className="login-box">
          <h2>Doctor Login</h2>
          <input
            type="text"
            placeholder="Enter your name"
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
            className="login-input"
          />
          <button className="register-btn" onClick={handleLogin}>
            <LogIn size={18} style={{ marginRight: "8px" }} /> LOGIN
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="top-header">
        <div className="logo">GA</div>
        <div className="search-container">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="SEARCH..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="user-profile">
          <strong>{doctorName}</strong>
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
        <button
          className={`nav-btn ${activeTab === "REGISTER" ? "active" : ""}`}
          onClick={() => setActiveTab("REGISTER")}
        >
          <UserPlus size={18} /> REGISTER
        </button>
        <button
          className={`nav-btn ${activeTab === "APPOINTMENT" ? "active" : ""}`}
          onClick={() => setActiveTab("APPOINTMENT")}
        >
          <Calendar size={18} /> APPOINTMENT
        </button>
      </nav>

      {/* CONTENT AREA */}
      {activeTab === "DASHBOARD" && (
        <>
          <div className="main-grid">
            <div className="scan-card">
              <Camera size={48} color="#cbd5e1" />
              <button
                className="register-btn"
                style={{ backgroundColor: "#1e1b4b", color: "white" }}
                onClick={handleScan}
              >
                SCAN
              </button>
            </div>

            <div className="welcome-banner">
              <div>
                <h1>HELLO, {doctorName.toUpperCase()}!</h1>
                <p>Nurse - Hopital FANN</p>
              </div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card" style={{ backgroundColor: "#dcfce7" }}>
              <h2>{patients.length}</h2>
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
        </>
      )}

      {activeTab === "LIST" && (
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
              {filteredPatients.map((p) => (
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
      )}

      {activeTab === "REGISTER" && (
        <div className="form-container">
          <h2>Register New Patient</h2>
          <input
            type="text"
            placeholder="Patient ID"
            value={newPatient.id}
            onChange={(e) =>
              setNewPatient({ ...newPatient, id: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Patient Name"
            value={newPatient.name}
            onChange={(e) =>
              setNewPatient({ ...newPatient, name: e.target.value })
            }
          />
          <input
            type="date"
            value={newPatient.dueDate}
            onChange={(e) =>
              setNewPatient({ ...newPatient, dueDate: e.target.value })
            }
          />
          <button className="register-btn" onClick={handleRegister}>
            <UserPlus size={16} style={{ marginRight: "6px" }} /> Register
            Patient
          </button>
        </div>
      )}

      {activeTab === "APPOINTMENT" && (
        <div className="form-container">
          <h2>Set Appointment</h2>
          <input
            type="text"
            placeholder="Patient Name"
            value={appointment.name}
            onChange={(e) =>
              setAppointment({ ...appointment, name: e.target.value })
            }
          />
          <input
            type="date"
            value={appointment.date}
            onChange={(e) =>
              setAppointment({ ...appointment, date: e.target.value })
            }
          />
          <button className="register-btn" onClick={handleAppointment}>
            <Bell size={16} style={{ marginRight: "6px" }} /> Notify and Save
          </button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
