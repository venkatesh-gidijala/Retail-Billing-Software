import React from 'react';
import { useNavigate } from 'react-router-dom';

function NotFound() {
    const navigate = useNavigate();

    return (
        <div
            style={{
                background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
                color: '#f1f5f9',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                fontFamily: 'Inter, sans-serif',
                padding: '20px'
            }}
        >
            <h1
                style={{
                    fontSize: '8rem',
                    fontWeight: '800',
                    background: 'linear-gradient(90deg, #3b82f6, #06b6d4)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '0.5rem',
                    letterSpacing: '-3px'
                }}
            >
                404
            </h1>

            <h2 style={{ fontSize: '2rem', marginBottom: '10px', color: '#e2e8f0' }}>
                Oops! Page Not Found
            </h2>

            <p style={{ color: '#94a3b8', maxWidth: '400px', marginBottom: '30px' }}>
                The page you’re looking for doesn’t exist or might have been moved.
                Let’s get you back on track!
            </p>

            <button
                onClick={() => navigate('/dashboard')}
                style={{
                    background: 'linear-gradient(90deg, #3b82f6, #06b6d4)',
                    padding: '12px 24px',
                    border: 'none',
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)',
                    transition: 'transform 0.2s ease, box-shadow 0.3s ease'
                }}
                onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 0 25px rgba(56, 189, 248, 0.5)';
                }}
                onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 0 20px rgba(56, 189, 248, 0.3)';
                }}
            >
                ⬅ Back to Dashboard
            </button>
        </div>
    );
}

export default NotFound;
