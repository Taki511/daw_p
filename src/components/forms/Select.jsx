import React from 'react';

export const Select = ({ 
  label, 
  name,
  value,
  onChange,
  options = [],
  required = false,
  error,
  disabled = false,
  placeholder = '...choose',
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

  const selectStyle = {
    width: '100%',
    padding: '12px 16px',
    fontSize: '14px',
    border: `2px solid ${error ? '#f56565' : '#e2e8f0'}`,
    borderRadius: '8px',
    outline: 'none',
    transition: 'all 0.2s',
    backgroundColor: disabled ? '#f7fafc' : 'white',
    cursor: disabled ? 'not-allowed' : 'pointer',
    direction: 'rtl'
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
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        style={selectStyle}
        onFocus={(e) => {
          e.target.style.borderColor = error ? '#f56565' : '#667eea';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = error ? '#f56565' : '#e2e8f0';
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <div style={errorStyle}>{error}</div>}
    </div>
  );
};