import React, { useState, useEffect } from 'react';
import axios from '../../api/axios';
import { formatCurrency, formatDate } from '../../utils/formatters';

const MyBills = () => {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const response = await axios.get('/bills/mine');
      setBills(response.data);
    } catch (error) {
      console.error('Error fetching bills:', error);
    }
  };

  const totalOutstanding = bills
    .filter(bill => bill.status === 'UNPAID')
    .reduce((sum, bill) => sum + parseFloat(bill.amount), 0);

  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '30px' }}>My Bills</h1>
      
      {totalOutstanding > 0 && (
        <div className="card" style={{ background: '#fed7d7', marginBottom: '20px' }}>
          <h3 style={{ color: '#742a2a' }}>
            Total Outstanding: {formatCurrency(totalOutstanding)}
          </h3>
        </div>
      )}

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Year</th>
              <th>Amount</th>
              <th>Due Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bills.map((bill) => (
              <tr key={bill.id}>
                <td>{bill.month}</td>
                <td>{bill.year}</td>
                <td>{formatCurrency(bill.amount)}</td>
                <td>{formatDate(bill.dueDate)}</td>
                <td>
                  <span className={`badge ${bill.status === 'PAID' ? 'badge-success' : 'badge-warning'}`}>
                    {bill.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBills;