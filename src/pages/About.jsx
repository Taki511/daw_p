import React from 'react';
import { Card } from '../components/common/Card';

export const About = () => {
  return (
    <div style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '20px', textAlign: 'center' }}>
        About Us
      </h1>
      
      <Card>
        <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#2d3748', marginBottom: '20px' }}>
          The SciEvents Platform is a comprehensive and integrated system for organizing and managing scientific events and conferences.
          We provide professional tools for organizers and participants to ensure the success of every event.
        </p>

        <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px' }}>
          Our Vision
        </h3>
        <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#2d3748' }}>
          To be the leading platform for managing scientific events in the region.
        </p>

        <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginTop: '30px', marginBottom: '15px' }}>
          Our Mission
        </h3>
        <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#2d3748' }}>
          Facilitating the organization and follow-up of scientific events through modern and easy-to-use technical tools.
        </p>
      </Card>
    </div>
  );
};