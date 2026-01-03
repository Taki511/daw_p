import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sidebar } from '../components/common/Sidebar';

export const DashboardLayout = ({ children, sidebarItems, activeSidebar }) => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = React.useState(activeSidebar || 'dashboard');
  const [user, setUser] = React.useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  React.useEffect(() => {
    // Fetch user data from localStorage
    const token = localStorage.getItem('authToken');
    if (token) {
      const userName = localStorage.getItem('userName') || 'User';
      const userRole = localStorage.getItem('userRole') || 'User';
      // Capitalize first letter for display
      const displayRole = userRole.charAt(0).toUpperCase() + userRole.slice(1);
      setUser({ name: userName, role: displayRole });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    navigate('/');
  };

  const layoutStyle = {
    minHeight: '100vh',
    backgroundColor: '#f7fafc'
  };

  const headerStyle = {
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 100
  };

  const logoStyle = {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#667eea',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textDecoration: 'none'
  };

  const userMenuStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  };

  const homeLinkStyle = {
    padding: '8px 16px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600',
    textDecoration: 'none',
    display: 'inline-block'
  };

  const contentWrapperStyle = {
    display: 'flex'
  };

  const sidebarWrapperStyle = {
    width: isSidebarOpen ? '250px' : '0',
    transition: 'width 0.3s',
    overflow: 'hidden'
  };

  const mainContentStyle = {
    flex: 1,
    padding: '24px',
    minHeight: 'calc(100vh - 70px)'
  };

  const menuButtonStyle = {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    padding: '4px 8px',
    color: '#667eea'
  };

  return (
    <div style={layoutStyle}>
      <header style={headerStyle}>
        <div style={logoStyle}>
          <button style={menuButtonStyle} onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            ☰
          </button>
          <Link to="/" style={logoStyle}>
            <span>SciEvents</span>
          </Link>
        </div>
        <div style={userMenuStyle}>
          {user && (
            <>
              <Link to="/" style={homeLinkStyle}>
                Home
              </Link>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#2d3748' }}>
                  {user.name}
                </div>
                <div style={{ fontSize: '12px', color: '#718096' }}>
                  {user.role}
                </div>
              </div>
              <button
                onClick={handleLogout}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#f56565',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: '600'
                }}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </header>

      <div style={contentWrapperStyle}>
        <div style={sidebarWrapperStyle}>
          <Sidebar
            items={sidebarItems || []}
            activeItem={activeItem}
            onItemClick={(id) => {
              setActiveItem(id);
              // Handle navigation using navigate
              navigate(`/${id}`);
            }}
          />
        </div>
        <main style={mainContentStyle}>
          {children}
        </main>
      </div>
    </div>
  );
};