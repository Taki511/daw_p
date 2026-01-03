import React from 'react';
import { Button } from '../components/common/Button';

export const NotFound = () => {
  return (
    <div style={{ 
      minHeight: '80vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '120px', margin: 0 }}>404</h1>
      <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Page Not Found</h2>
      <p style={{ color: '#718096', marginBottom: '24px' }}>
        Sorry, the page you are looking for does not exist
      </p>
      <Button onClick={() => window.location.href = '/'}>
        Back to Home
      </Button>
    </div>
  );
};