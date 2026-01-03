import React from 'react';

export const Checkbox = ({ 
  label,
  name,
  checked,
  onChange,
  disabled = false,
  error
}) => {
  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    direction: 'rtl'
  };

  const checkboxStyle = {
    width: '18px',
    height: '18px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    accentColor: '#667eea'
  };

  const labelStyle = {
    fontSize: '14px',
    color: '#2d3748',
    cursor: disabled ? 'not-allowed' : 'pointer',
    userSelect: 'none'
  };

  const errorStyle = {
    color: '#f56565',
    fontSize: '12px',
    marginTop: '6px',
    textAlign: 'right'
  };

  return (
    <div>
      <label style={containerStyle}>
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          style={checkboxStyle}
        />
        <span style={labelStyle}>{label}</span>
      </label>
      {error && <div style={errorStyle}>{error}</div>}
    </div>
  );
};