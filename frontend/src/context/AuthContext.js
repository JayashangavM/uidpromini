// src/context/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, provider } from '../firebase';
import {
    signOut,
    signInWithPopup,
    onAuthStateChanged,
} from 'firebase/auth';

// Create the context
const AuthContext = createContext();

// Default credentials for admin and manager (custom auth)
const DEFAULT_USERS = {
    'admin@gmail.com': {
        password: 'admin123',
        role: 'admin',
        displayName: 'Admin User'
    },
    'manager@gmail.com': {
        password: 'manager123',
        role: 'manager',
        displayName: 'Manager User'
    }
};

// Provider component
export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [role, setRole] = useState('user');
    const [loading, setLoading] = useState(true);

    // Monitor Firebase auth state (for Google login)
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                // If user is from Google login, set as regular user
                if (user.providerData && user.providerData[0].providerId === 'google.com') {
                    setCurrentUser(user);
                    setRole('user');
                }
                // If user is from email/password (admin/manager), keep their role
                else if (DEFAULT_USERS[user.email]) {
                    setCurrentUser(user);
                    setRole(DEFAULT_USERS[user.email].role);
                } else {
                    setCurrentUser(user);
                    setRole('user');
                }
            } else {
                setCurrentUser(null);
                setRole('user');
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    // Custom email/password login (only for admin/manager)
    const login = async (email, password) => {
        // Check if it's an admin/manager email
        if (DEFAULT_USERS[email]) {
            const user = DEFAULT_USERS[email];

            if (user.password === password) {
                // Create a mock Firebase user object for admin/manager
                const mockUser = {
                    email: email,
                    displayName: user.displayName,
                    uid: `custom-${email}`,
                    providerData: [{ providerId: 'password' }]
                };

                setCurrentUser(mockUser);
                setRole(user.role);

                // Store in sessionStorage to persist during the session
                sessionStorage.setItem('currentUser', JSON.stringify(mockUser));
                sessionStorage.setItem('userRole', user.role);

                return mockUser;
            } else {
                throw new Error('Invalid password');
            }
        } else {
            throw new Error('Email/Password login only available for admin and manager accounts');
        }
    };

    // Google login (Firebase)
    const loginWithGoogle = () => {
        return signInWithPopup(auth, provider);
    };

    // Logout
    const logout = async () => {
        // Clear session storage for custom auth
        sessionStorage.removeItem('currentUser');
        sessionStorage.removeItem('userRole');

        // Sign out from Firebase (only if it's a real Firebase user)
        if (currentUser && currentUser.uid && !currentUser.uid.startsWith('custom-')) {
            await signOut(auth);
        }

        // Reset state
        setCurrentUser(null);
        setRole('user');
    };

    const value = {
        currentUser,
        role,
        login,
        loginWithGoogle,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

// Custom hook for easier use
export const useAuth = () => {
    return useContext(AuthContext);
};
