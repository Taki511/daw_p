import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';

export const MainLayout = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = React.useState(null);
  const [userRole, setUserRole] = React.useState(null);

  React.useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('authToken');
    const role = localStorage.getItem('userRole');
    if (token) {
      const userName = localStorage.getItem('userName') || 'User';
      setUser({ name: userName });
      setUserRole(role);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    setUser(null);
    setUserRole(null);
    navigate('/');
  };

  const layoutStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#f7fafc'
  };

  const mainStyle = {
    flex: 1,
    width: '100%'
  };

  return (
    <div style={layoutStyle}>
      <Navbar user={user} userRole={userRole} onLogout={handleLogout} />
      <main style={mainStyle}>{children}</main>
      <Footer />
    </div>
  );
};