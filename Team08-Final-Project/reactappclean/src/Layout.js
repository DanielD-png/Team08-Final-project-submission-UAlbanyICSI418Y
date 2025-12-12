import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import { useAuth } from './AuthContext';

const Layout = () => {
  const { theme, toggleTheme, increaseFontSize, decreaseFontSize } = useTheme();
  const { userId, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/Login');
  };

  const isAuthPage = location.pathname === '/Login' || location.pathname === '/Signup';

  return (
    <div className={`min-vh-100 d-flex flex-column ${theme === 'dark' ? 'bg-dark text-light' : 'bg-light text-dark'}`}>
      <header className="p-3 border-bottom">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-between">
            <Link to="/" className={`d-flex align-items-center mb-2 mb-lg-0 text-decoration-none ${theme === 'dark' ? 'text-light' : 'text-dark'}`}>
              <span className="fs-4 fw-bold">GPA Calculator</span>
            </Link>

            <div className="d-flex align-items-center gap-3">
              {/* Font Size Controls */}
              <div className="btn-group" role="group">
                <button type="button" className={`btn btn-sm ${theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark'}`} onClick={decreaseFontSize}>A-</button>
                <button type="button" className={`btn btn-sm ${theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark'}`} onClick={increaseFontSize}>A+</button>
              </div>

              {/* Theme Toggle */}
              <button 
                className={`btn btn-sm ${theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark'}`}
                onClick={toggleTheme}
                title="Toggle Theme"
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>

              {/* Auth Buttons */}
              {userId ? (
                <div className="dropdown text-end">
                  <button className={`btn ${theme === 'dark' ? 'btn-secondary' : 'btn-primary'} dropdown-toggle`} type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Menu
                  </button>
                  <ul className="dropdown-menu text-small">
                    <li><Link className="dropdown-item" to="/Classes">Dashboard</Link></li>
                    <li><Link className="dropdown-item" to="/AddClass">Add Class</Link></li>
                    <li><Link className="dropdown-item" to="/WhatIf">What-If Planner</Link></li>
                    <li><Link className="dropdown-item" to="/AttentionGuide">Attention Guide</Link></li>
                    <li><Link className="dropdown-item" to="/Settings">Settings</Link></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><button className="dropdown-item" onClick={handleLogout}>Sign out</button></li>
                  </ul>
                </div>
              ) : (
                !isAuthPage && (
                  <div className="text-end">
                    <Link to="/Login" className={`btn me-2 ${theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark'}`}>Login</Link>
                    <Link to="/Signup" className="btn btn-warning">Sign-up</Link>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow-1 py-4">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className={`py-3 my-4 border-top ${theme === 'dark' ? 'border-secondary' : ''}`}>
        <p className={`text-center ${theme === 'dark' ? 'text-white-50' : 'text-muted'}`}>© 2025 GPA Calculator</p>
      </footer>
    </div>
  );
};

export default Layout;
