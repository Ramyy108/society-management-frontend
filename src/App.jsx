import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import NoticesManagement from './pages/admin/NoticesManagement';
import BillsManagement from './pages/admin/BillsManagement';
import ComplaintsManagement from './pages/admin/ComplaintsManagement';
import MyBills from './pages/owner/MyBills';
import Notices from './pages/owner/Notices';
import RaiseComplaint from './pages/owner/RaiseComplaint';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import { useAuth } from './context/AuthContext';

function App() {
  const { user } = useAuth();

  return (
    <>
      {user && <Navbar />}
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/notices"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <NoticesManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/bills"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <BillsManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/complaints"
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <ComplaintsManagement />
            </ProtectedRoute>
          }
        />
        
        {/* Owner Routes */}
        <Route
          path="/owner"
          element={
            <ProtectedRoute allowedRoles={['OWNER']}>
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/bills"
          element={
            <ProtectedRoute allowedRoles={['OWNER']}>
              <MyBills />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/notices"
          element={
            <ProtectedRoute allowedRoles={['OWNER']}>
              <Notices />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/complaint"
          element={
            <ProtectedRoute allowedRoles={['OWNER']}>
              <RaiseComplaint />
            </ProtectedRoute>
          }
        />
        
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </>
  );
}

export default App;

