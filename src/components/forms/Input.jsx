import React from 'react';

export const Input = ({ 
  label, 
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  disabled = false,
  icon,
  fullWidth = true
}) => {
  const containerStyle = {
    marginBottom: '20px',
    width: fullWidth ? '100%' : 'auto'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: '8px',
    textAlign: 'right'
  };

  const inputWrapperStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  };

  const inputStyle = {
    width: '100%',
    padding: icon ? '12px 16px 12px 40px' : '12px 16px',
    fontSize: '14px',
    border: `2px solid ${error ? '#f56565' : '#e2e8f0'}`,
    borderRadius: '8px',
    outline: 'none',
    transition: 'all 0.2s',
    backgroundColor: disabled ? '#f7fafc' : 'white',
    cursor: disabled ? 'not-allowed' : 'text',
    direction: 'ltr',
    textAlign: 'left'
  };

  const iconStyle = {
    position: 'absolute',
    right: '12px',
    color: '#718096',
    pointerEvents: 'none'
  };

  const errorStyle = {
    color: '#f56565',
    fontSize: '12px',
    marginTop: '6px',
    textAlign: 'right'
  };

  return (
    <div style={containerStyle}>
      {label && (
        <label style={labelStyle}>
          {label} {required && <span style={{ color: '#f56565' }}>*</span>}
        </label>
      )}
      <div style={inputWrapperStyle}>
        {icon && <span style={iconStyle}>{icon}</span>}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          style={inputStyle}
          onFocus={(e) => {
            e.target.style.borderColor = error ? '#f56565' : '#667eea';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = error ? '#f56565' : '#e2e8f0';
          }}
        />
      </div>
      {error && <div style={errorStyle}>{error}</div>}
    </div>
  );
};