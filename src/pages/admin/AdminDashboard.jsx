import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../api/axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalNotices: 0,
    totalBills: 0,
    pendingComplaints: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [notices, bills, complaints] = await Promise.all([
        axios.get('/notices'),
        axios.get('/bills'),
        axios.get('/complaints'),
      ]);

      setStats({
        totalNotices: notices.data.length,
        totalBills: bills.data.length,
        pendingComplaints: complaints.data.filter(c => c.status === 'PENDING').length,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '30px' }}>Admin Dashboard</h1>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Notices</h3>
          <div className="value">{stats.totalNotices}</div>
        </div>
        
        <div className="stat-card">
          <h3>Total Bills</h3>
          <div className="value">{stats.totalBills}</div>
        </div>
        
        <div className="stat-card">
          <h3>Pending Complaints</h3>
          <div className="value">{stats.pendingComplaints}</div>
        </div>
      </div>
      
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link to="/admin/notices" className="btn btn-primary">
            Manage Notices
          </Link>
          <Link to="/admin/bills" className="btn btn-primary">
            Manage Bills
          </Link>
          <Link to="/admin/complaints" className="btn btn-primary">
            View Complaints
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;