import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { currentUser, logout, role } = useAuth();

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm p-3">
            <div className="container-fluid">
                <Link className="navbar-brand fw-bold" to="/">Craft Fair Tracker</Link>
                <div className="d-flex">
                    {currentUser ? (
                        <>
                            {/* Home link for easy navigation */}
                            <Link className="btn btn-outline-dark me-2" to="/">
                                <i className="fas fa-home me-1"></i>Home
                            </Link>

                            {/* Common links for all logged-in users */}
                            <Link className="btn btn-outline-primary me-2" to="/vendor">Vendor Form</Link>
                            <Link className="btn btn-outline-primary me-2" to="/booking">Booth Booking</Link>
                            <Link className="btn btn-outline-primary me-2" to="/sales">Sales</Link>
                            <Link className="btn btn-outline-primary me-2" to="/feedback">Feedback</Link>

                            {/* Reports visible to all but content is role-aware */}
                            <Link className="btn btn-outline-success me-2" to="/reports">Reports</Link>

                            {/* Manager/Admin-only: vendor management */}
                            {(role === 'manager' || role === 'admin') && (
                                <Link className="btn btn-outline-secondary me-2" to="/vendors">Vendors</Link>
                            )}

                            {/* Admin-only actions could be added here */}
                            <button onClick={logout} className="btn btn-danger">Logout</button>
                        </>
                    ) : (
                        <Link className="btn btn-primary" to="/login">Login</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
