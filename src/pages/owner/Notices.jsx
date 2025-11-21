import React, { useState, useEffect } from 'react';
import axios from '../../api/axios';
import { formatDateTime } from '../../utils/formatters';

const Notices = () => {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await axios.get('/notices/mine');
      setNotices(response.data);
    } catch (error) {
      console.error('Error fetching notices:', error);
    }
  };

  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '30px' }}>Notices</h1>

      {notices.map((notice) => (
        <div key={notice.id} className="card">
          <h2>{notice.title}</h2>
          <p style={{ color: '#718096', fontSize: '14px' }}>
            Posted on {formatDateTime(notice.createdAt)}
          </p>
          <p style={{ marginTop: '10px' }}>{notice.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Notices;