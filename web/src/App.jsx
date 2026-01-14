import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import EditProduct from './pages/EditProduct';
import InfoRestricted from './pages/InfoRestricted';

function App() {
  return (
    <Routes>
      <Route path="/bilgi-gizli" element={<InfoRestricted />} />
      <Route path="/" element={<Navigate to="/bilgi-gizli" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/edit/:id" element={<EditProduct />} />
    </Routes>
  );
}

export default App;
