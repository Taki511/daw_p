import React from 'react';
export const Card = ({ 
  children, 
  title, 
  subtitle,
  onClick,
  hoverable = false,
  padding = '20px'
}) => {
  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: padding,
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    cursor: hoverable ? 'pointer' : 'default',
    transition: 'all 0.2s',
    marginBottom: '16px'
  };

  const hoverStyle = hoverable ? {
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
  } : {};

  const titleStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1a202c',
    marginBottom: subtitle ? '8px' : '16px'
  };

  const subtitleStyle = {
    fontSize: '14px',
    color: '#718096',
    marginBottom: '16px'
  };

  return (
    <div 
      style={cardStyle}
      onClick={onClick}
      onMouseEnter={(e) => {
        if (hoverable) {
          Object.assign(e.currentTarget.style, hoverStyle);
        }
      }}
      onMouseLeave={(e) => {
        if (hoverable) {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        }
      }}
    >
      {title && <h3 style={titleStyle}>{title}</h3>}
      {subtitle && <p style={subtitleStyle}>{subtitle}</p>}
      {children}
    </div>
  );
};