export const AuthLayout = ({ children }) => {
  const layoutStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    position: 'relative'
  };

  const containerStyle = {
    width: '100%',
    maxWidth: '500px'
  };

  const homeLinkStyle = {
    position: 'absolute',
    top: '20px',
    left: '20px',
    padding: '10px 20px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: 'white',
    border: '2px solid white',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'all 0.3s',
    backdropFilter: 'blur(10px)'
  };

  return (
    <div style={layoutStyle}>
      <a
        href="/"
        style={homeLinkStyle}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = 'white';
          e.target.style.color = '#667eea';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
          e.target.style.color = 'white';
        }}
      >
        Home
      </a>
      <div style={containerStyle}>
        {children}
      </div>
    </div>
  );
};