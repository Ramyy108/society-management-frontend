import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to={user?.role === 'ADMIN' ? '/admin' : '/owner'} className="navbar-brand">
          Society Management
        </Link>
        <div className="navbar-nav">
          <span>Welcome, {user?.name}</span>
          <span className="badge badge-info">{user?.role}</span>
          <button onClick={handleLogout} className="btn btn-primary">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;