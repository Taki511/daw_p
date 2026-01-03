import React from 'react';

export const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  fullWidth = false,
  type = 'button'
}) => {
  const baseStyles = {
    border: 'none',
    borderRadius: '8px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontWeight: '600',
    transition: 'all 0.2s',
    opacity: disabled ? 0.6 : 1,
    width: fullWidth ? '100%' : 'auto'
  };

  const variants = {
    primary: {
      backgroundColor: '#667eea',
      color: 'white',
    },
    secondary: {
      backgroundColor: '#e2e8f0',
      color: '#2d3748',
    },
    success: {
      backgroundColor: '#48bb78',
      color: 'white',
    },
    danger: {
      backgroundColor: '#f56565',
      color: 'white',
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#667eea',
      border: '2px solid #667eea',
    }
  };

  const sizes = {
    small: { padding: '8px 16px', fontSize: '12px' },
    medium: { padding: '12px 24px', fontSize: '14px' },
    large: { padding: '14px 28px', fontSize: '16px' }
  };

  const buttonStyle = {
    ...baseStyles,
    ...variants[variant],
    ...sizes[size]
  };

  return (
    <button 
      type={type}
      style={buttonStyle}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};