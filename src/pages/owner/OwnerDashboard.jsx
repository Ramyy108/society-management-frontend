import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../api/axios';
import { formatCurrency } from '../../utils/formatters';

const OwnerDashboard = () => {
  const [stats, setStats] = useState({
    totalNotices: 0,
    totalDue: 0,
    totalBills: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [notices, bills] = await Promise.all([
        axios.get('/notices/mine'),
        axios.get('/bills/mine'),
      ]);

      const totalDue = bills.data
        .filter(bill => bill.status === 'UNPAID')
        .reduce((sum, bill) => sum + parseFloat(bill.amount), 0);

      setStats({
        totalNotices: notices.data.length,
        totalDue: totalDue,
        totalBills: bills.data.length,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '30px' }}>Owner Dashboard</h1>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Notices</h3>
          <div className="value">{stats.totalNotices}</div>
        </div>
        
        <div className="stat-card">
          <h3>Total Due</h3>
          <div className="value">{formatCurrency(stats.totalDue)}</div>
        </div>
        
        <div className="stat-card">
          <h3>Total Bills</h3>
          <div className="value">{stats.totalBills}</div>
        </div>
      </div>
      
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link to="/owner/bills" className="btn btn-primary">
            My Bills
          </Link>
          <Link to="/owner/notices" className="btn btn-primary">
            View Notices
          </Link>
          <Link to="/owner/complaint" className="btn btn-primary">
            Raise Complaint
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;