import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import VendorForm from './pages/VendorForm';
import BookingForm from './pages/BookingForm';
import SalesForm from './pages/SalesForm';
import FeedbackForm from './pages/FeedbackForm';
import Reports from './pages/Reports';
import VendorsList from './pages/VendorsList';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Vendor-accessible pages (user, manager, admin) */}
        <Route
          path="/vendor"
          element={
            <ProtectedRoute allowedRoles={['user', 'manager', 'admin']}>
              <VendorForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/booking"
          element={
            <ProtectedRoute allowedRoles={['user', 'manager', 'admin']}>
              <BookingForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sales"
          element={
            <ProtectedRoute allowedRoles={['user', 'manager', 'admin']}>
              <SalesForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/feedback"
          element={
            <ProtectedRoute allowedRoles={['user', 'manager', 'admin']}>
              <FeedbackForm />
            </ProtectedRoute>
          }
        />

        {/* Manager/Admin pages */}
        <Route
          path="/vendors"
          element={
            <ProtectedRoute allowedRoles={['manager', 'admin']}>
              <VendorsList />
            </ProtectedRoute>
          }
        />

        {/* Reports: show role-appropriate view inside component */}
        <Route
          path="/reports"
          element={
            <ProtectedRoute allowedRoles={['user', 'manager', 'admin']}>
              <Reports />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
