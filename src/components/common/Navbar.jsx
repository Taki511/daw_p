import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './Button';
import { getDashboardRoute } from '../../utils/constants';

export const Navbar = ({ user, userRole, onLogout }) => {
  const navigate = useNavigate();
  const navStyle = {
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    padding: '16px 0',
    position: 'sticky',
    top: 0,
    zIndex: 100
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const logoStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#667eea',
    textDecoration: 'none'
  };

  const navLinksStyle = {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
    listStyle: 'none',
    margin: 0,
    padding: 0
  };

  const linkStyle = {
    color: '#2d3748',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'color 0.2s'
  };

  const userMenuStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  };

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <Link to="/" style={logoStyle}>SciEvents</Link>

        <ul style={navLinksStyle}>
          <li><Link to="/" style={linkStyle}>Home</Link></li>
          <li><Link to="/events" style={linkStyle}>Conferences</Link></li>
          <li><Link to="/workshops" style={linkStyle}> Workshops</Link></li>
          <li><Link to="/about" style={linkStyle}> Who are we</Link></li>
          <li><Link to="/contact" style={linkStyle}> Contact Us</Link></li>
          {user && userRole && (
            <li><Link to={getDashboardRoute(userRole)} style={linkStyle}>Dashboard</Link></li>
          )}
        </ul>

        <div style={userMenuStyle}>
          {user ? (
            <>
              <span style={{ fontSize: '14px', color: '#2d3748' }}>
                Welcome {user.name}
              </span>
              <Button variant="outline" size="small" onClick={onLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" size="small" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button variant="primary" size="small" onClick={() => navigate('/register')}>
                Create Account
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};