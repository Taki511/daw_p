export const Loading = ({ size = 'medium', text = '...Loading' }) => {
  const sizes = {
    small: { width: '20px', height: '20px', borderWidth: '2px' },
    medium: { width: '40px', height: '40px', borderWidth: '4px' },
    large: { width: '60px', height: '60px', borderWidth: '5px' }
  };

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px',
    gap: '16px'
  };

  const spinnerStyle = {
    ...sizes[size],
    border: `${sizes[size].borderWidth} solid #e2e8f0`,
    borderTop: `${sizes[size].borderWidth} solid #667eea`,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  };

  const textStyle = {
    color: '#718096',
    fontSize: '14px'
  };

  // Add keyframes animation
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  if (!document.head.querySelector('[data-loading-animation]')) {
    styleSheet.setAttribute('data-loading-animation', 'true');
    document.head.appendChild(styleSheet);
  }

  return (
    <div style={containerStyle}>
      <div style={spinnerStyle}></div>
      {text && <div style={textStyle}>{text}</div>}
    </div>
  );
};