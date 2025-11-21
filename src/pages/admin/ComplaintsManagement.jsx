import React, { useState, useEffect } from 'react';
import axios from '../../api/axios';
import { formatDateTime } from '../../utils/formatters';

const ComplaintsManagement = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await axios.get('/complaints');
      setComplaints(response.data);
    } catch (error) {
      console.error('Error fetching complaints:', error);
    }
  };

  const handleResolve = async (id) => {
    try {
      await axios.put(`/complaints/${id}/resolve`);
      fetchComplaints();
    } catch (error) {
      console.error('Error resolving complaint:', error);
    }
  };

  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '30px' }}>Complaints Management</h1>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Owner</th>
              <th>Flat</th>
              <th>Title</th>
              <th>Description</th>
              <th>Created At</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => (
              <tr key={complaint.id}>
                <td>{complaint.ownerName}</td>
                <td>{complaint.flatNumber}</td>
                <td>{complaint.title}</td>
                <td>{complaint.description}</td>
                <td>{formatDateTime(complaint.createdAt)}</td>
                <td>
                  <span className={`badge ${complaint.status === 'RESOLVED' ? 'badge-success' : 'badge-warning'}`}>
                    {complaint.status}
                  </span>
                </td>
                <td>
                  {complaint.status === 'PENDING' && (
                    <button onClick={() => handleResolve(complaint.id)} className="btn btn-success">
                      Mark Resolved
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComplaintsManagement;