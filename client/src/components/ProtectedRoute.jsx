import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    const userInfo = localStorage.getItem('userInfo'); // Simple check, ideally verify token expiry
    return userInfo ? <Outlet /> : <Navigate to="/admin/login" />;
};

export default ProtectedRoute;
