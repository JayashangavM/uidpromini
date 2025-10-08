// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { currentUser, role } = useAuth();

    // If not logged in, redirect to login page
    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    // If role is not allowed, redirect to a "not authorized" page or home
    if (allowedRoles && !allowedRoles.includes(role)) {
        return <Navigate to="/" replace />;
    }

    // Otherwise, render the protected component
    return children;
};

export default ProtectedRoute;
