/*import { useState } from 'react';
import { Layout, Users, Search, Camera, UserPlus } from 'lucide-react';

import './App.css'; // Import the CSS file we created above

const App = () => {
  const [activeTab, setActiveTab] = useState('DASHBOARD');

  const patients = [
    { id: '001', name: 'Alioune Diouf', dueDate: '20/11/2025', status: 'completed' },
    { id: '002', name: 'Absa Dieng', dueDate: '20/11/2025', status: 'due' },
    { id: '003', name: 'Sokhna Ba', dueDate: '20/11/2025', status: 'overdue' },
  ];

  return (
    <div className="dashboard-container">
    
      <header className="top-header">
        <div className="logo">GA</div>
        <div className="search-container">
          <Search className="search-icon" size={18} style={{position: 'absolute', left: '12px', top: '12px', color: '#94a3b8'}} />
          <input type="text" placeholder="SEARCH..." className="search-input" />
        </div>
        <div className="user-profile">
          <strong>Amina DIAGNE</strong>
        </div>
      </header>

      
      <nav className="nav-tabs">
        <button 
          className={`nav-btn ${activeTab === 'DASHBOARD' ? 'active' : ''}`}
          onClick={() => setActiveTab('DASHBOARD')}
        >
          <Layout size={18} /> DASHBOARD
        </button>
        <button 
          className={`nav-btn ${activeTab === 'LIST' ? 'active' : ''}`}
          onClick={() => setActiveTab('LIST')}
        >
          <Users size={18} /> LIST OF PATIENTS
        </button>
      </nav>

      
      <div className="main-grid">
        <div className="scan-card">
          <Camera size={48} color="#cbd5e1" />
          <button className="register-btn" style={{backgroundColor: '#1e1b4b', color: 'white'}}>SCAN</button>
        </div>

        <div className="welcome-banner">
          <div>
            <h1>HELLO, AMINA !</h1>
            <p>Nurse - Hopital FANN</p>
            <button className="register-btn">
               <UserPlus size={18} style={{marginRight: '8px'}} /> REGISTER PATIENT
            </button>
          </div>
        </div>
      </div>

      
      <div className="stats-grid">
        <div className="stat-card" style={{backgroundColor: '#dcfce7'}}>
          <h2>98</h2>
          <p>Total Patients</p>
        </div>
        <div className="stat-card" style={{backgroundColor: '#e0e7ff'}}>
          <h2>32</h2>
          <p>Upcoming Appointments</p>
        </div>
        <div className="stat-card" style={{backgroundColor: '#fce7f3'}}>
          <h2>4</h2>
          <p>Vaccines Due Today</p>
        </div>
      </div>

      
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
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.dueDate}</td>
                <td>
                  <span className="status-dot" style={{
                    backgroundColor: p.status === 'completed' ? '#4ade80' : p.status === 'due' ? '#facc15' : '#f87171'
                  }}></span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default App;
*/
CSS

/* Dashboard.css */
:root {
  --primary-blue: #1e1b4b; /* indigo-900 */
  --bg-light: #f8fafc;
  --text-main: #1e293b;
  --white: #ffffff;
}

.dashboard-container {
  min-height: 100vh;
  background-color: var(--bg-light);
  padding: 24px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: var(--text-main);
}

/* Header & Search */
.top-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.search-container {
  flex: 1;
  max-width: 400px;
  margin: 0 40px;
  position: relative;
}

.search-input {
  width: 100%;
  padding: 10px 15px 10px 40px;
  border-radius: 25px;
  border: 1px solid #e2e8f0;
  outline: none;
}

/* Navigation Tabs */
/*
.nav-tabs {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 30px;
}

.nav-btn {
  padding: 10px 24px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  background: var(--white);
  cursor: pointer;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: 0.3s;
}

.nav-btn.active {
  background: var(--primary-blue);
  color: var(--white);
  box-shadow: 0 4px 12px rgba(30, 27, 75, 0.2);
}

/* Welcome Banner */
/*
.main-grid {
  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: 24px;
  margin-bottom: 30px;
}

.scan-card {
  background: var(--white);
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 30px;
}

.welcome-banner {
  background: var(--primary-blue);
  border-radius: 30px;
  padding: 40px;
  color: var(--white);
  display: flex;
  justify-content: space-between;
}

.register-btn {
  background: var(--white);
  color: var(--primary-blue);
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  font-weight: bold;
  cursor: pointer;
  margin-top: 20px;
}

/* Stats */
/*
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 30px;
}

.stat-card {
  padding: 24px;
  border-radius: 20px;
  text-align: center;
}

/* Table */
/*
.table-container {
  background: var(--white);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  background: #f1f5f9;
  padding: 16px;
  text-align: left;
  font-size: 14px;
}

td {
  padding: 16px;
  border-bottom: 1px solid #f1f5f9;
}

.status-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
}
*/
