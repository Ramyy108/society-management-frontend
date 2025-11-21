import React, { useState, useEffect } from 'react';
import axios from '../../api/axios';
import { formatCurrency, formatDate } from '../../utils/formatters';

const BillsManagement = () => {
  const [bills, setBills] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    month: '',
    year: new Date().getFullYear(),
  });

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const response = await axios.get('/bills');
      setBills(response.data);
    } catch (error) {
      console.error('Error fetching bills:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/bills/generate', formData);
      fetchBills();
      setShowModal(false);
      setFormData({ amount: '', month: '', year: new Date().getFullYear() });
      alert('Bills generated successfully!');
    } catch (error) {
      alert(error.response?.data?.error || 'Error generating bills');
    }
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: 'white' }}>Bills Management</h1>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">
          Generate Monthly Bills
        </button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Owner</th>
              <th>Flat</th>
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
                <td>{bill.ownerName}</td>
                <td>{bill.flatNumber}</td>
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

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>Generate Monthly Bills</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Amount</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Month</label>
                <select
                  className="form-select"
                  value={formData.month}
                  onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                  required
                >
                  <option value="">Select Month</option>
                  {months.map((month) => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Year</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary">Generate</button>
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-danger">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillsManagement;