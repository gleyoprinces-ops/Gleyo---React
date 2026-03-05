import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="db-container">
      {/* Sidebar - Floating Style */}
      <aside className="db-sidebar">
        <div className="db-logo">
          <h2>CampUs <span>Bites</span></h2>
        </div>
        <nav className="db-nav">
          <div className="nav-item active">Dashboard</div>
          <div className="nav-item">Users</div>
          <div className="nav-item">Orders</div>
          <div className="nav-item">Settings</div>
        </nav>
        <button className="logout-btn">Logout</button>
      </aside>

      {/* Main Workspace */}
      <main className="db-content">
        <header className="db-header">
          <div className="header-text">
            <h1>Dashboard Overview</h1>
            <p>Here is what's happening with CampUs Bites today.</p>
          </div>
          <div className="admin-pill">Admin User</div>
        </header>

        {/* Bento Grid Stats */}
        <section className="bento-grid">
          <div className="bento-item card-primary">
            <span className="pill-label">Total Revenue</span>
            <h3>$12,450.00</h3>
          </div>
          
          <div className="bento-item card-secondary">
            <span className="pill-label">Active Orders</span>
            <h3>42</h3>
          </div>

          <div className="bento-item card-secondary">
            <span className="pill-label">New Users</span>
            <h3>128</h3>
          </div>

          <div className="bento-item card-welcome">
            <h2>Welcome Back!</h2>
            <p>Your performance is up 15% from last week. Keep it up!</p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;