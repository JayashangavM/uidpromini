// src/pages/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const { login, loginWithGoogle, signup } = useAuth();
    const navigate = useNavigate();

    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleEmailLogin = async (e) => {
        e.preventDefault();
        try {
            setError('');
            setLoading(true);
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError('Failed to login. Please check your credentials.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleEmailSignup = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        if (password.length < 6) {
            setError('Password should be at least 6 characters.');
            return;
        }

        try {
            setError('');
            setLoading(true);
            await signup(email, password);
            navigate('/');
        } catch (err) {
            setError('Failed to create account. Email might already exist.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            setError('');
            setLoading(true);
            await loginWithGoogle();
            navigate('/');
        } catch (err) {
            setError('Google login failed.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setError('');
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        resetForm();
    };

    return (
        <div className="container mt-5" style={{ maxWidth: '400px' }}>
            <div className="text-center mb-4">
                <h3>{isLogin ? 'Login' : 'Create Account'}</h3>
                <p className="text-muted">
                    {isLogin ? 'Sign in to your account' : 'Create a new account to get started'}
                </p>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={isLogin ? handleEmailLogin : handleEmailSignup}>
                <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        placeholder={isLogin ? "Enter your password" : "Create a password"}
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={isLogin ? undefined : 6}
                    />
                    {!isLogin && (
                        <div className="form-text">Password must be at least 6 characters long</div>
                    )}
                </div>

                {!isLogin && (
                    <div className="mb-3">
                        <label className="form-label">Confirm Password</label>
                        <input
                            type="password"
                            placeholder="Confirm your password"
                            className="form-control"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>
                )}

                <button
                    type="submit"
                    className={`btn w-100 mb-3 ${isLogin ? 'btn-primary' : 'btn-success'}`}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            {isLogin ? 'Signing in...' : 'Creating account...'}
                        </>
                    ) : (
                        isLogin ? 'Sign In' : 'Create Account'
                    )}
                </button>
            </form>

            <div className="text-center mb-3">
                <button
                    type="button"
                    className="btn btn-link"
                    onClick={toggleMode}
                >
                    {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                </button>
            </div>

            <hr />

            <button
                onClick={handleGoogleLogin}
                className="btn btn-danger w-100"
                disabled={loading}
            >
                {loading ? (
                    <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Connecting...
                    </>
                ) : (
                    'Continue with Google'
                )}
            </button>

            {/* Demo Account Info */}
            <div className="mt-4 p-3 bg-light rounded">
                <h6 className="text-muted">🔑 Login Credentials:</h6>
                <div className="mb-2">
                    <strong>👑 Admin:</strong> admin@gmail.com / admin123<br/>
                    <strong>👨‍💼 Manager:</strong> manager@gmail.com / manager123<br/>
                    <strong>👤 Users:</strong> Use Google login (any Gmail)
                </div>
                <small className="text-muted">
                    <em>Admins/Managers use email/password. Regular users use Google login.</em>
                </small>
            </div>
        </div>
    );
};

export default Login;
