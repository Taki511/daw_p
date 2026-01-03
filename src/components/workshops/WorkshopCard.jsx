import React from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

export const WorkshopCard = ({ workshop }) => {
  const availableSeats = workshop.maxParticipants - workshop.currentParticipants;
  const isFull = availableSeats <= 0;

  const getLevelColor = (level) => {
    switch(level) {
      case 'مبتدئ': return '#48bb78';
      case 'متوسط': return '#ed8936';
      case 'متقدم': return '#f56565';
      default: return '#718096';
    }
  };

  return (
    <Card hoverable>
      <div style={{ marginBottom: '4px', fontSize: '12px', fontWeight: '600' }}>
        <span style={{
          padding: '4px 12px',
          borderRadius: '12px',
          backgroundColor: getLevelColor(workshop.level) + '20',
          color: getLevelColor(workshop.level)
        }}>
          {workshop.level}
        </span>
      </div>

      <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginTop: '12px', marginBottom: '8px' }}>
        {workshop.title}
      </h3>

      <p style={{ fontSize: '14px', color: '#718096', marginBottom: '16px', lineHeight: '1.5' }}>
        {workshop.description}
      </p>

      <div style={{ marginBottom: '16px', fontSize: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span>👨‍🏫</span>
          <span style={{ color: '#2d3748' }}>{workshop.instructor}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span>📅</span>
          <span style={{ color: '#2d3748' }}>{new Date(workshop.date).toLocaleDateString('ar')}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span>⏱️</span>
          <span style={{ color: '#2d3748' }}>{workshop.duration}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span>💰</span>
          <span style={{ color: '#2d3748', fontWeight: '600' }}>{workshop.price}</span>
        </div>
      </div>

      <div style={{ 
        marginBottom: '16px', 
        padding: '12px', 
        backgroundColor: isFull ? '#fed7d7' : '#c6f6d5', 
        borderRadius: '8px' 
      }}>
        <div style={{ fontSize: '13px', color: '#2d3748', marginBottom: '4px' }}>
          <strong>{isFull ? 'Completed' : `${availableSeats}  Available seat`}</strong>
        </div>
        <div style={{ fontSize: '12px', color: '#718096' }}>
          {workshop.currentParticipants} / {workshop.maxParticipants} Participant
        </div>
      </div>

      <Button 
        fullWidth
        disabled={isFull}
        onClick={() => window.location.href = `/workshops/${workshop.id}/register`}
      >
        {isFull ? 'Completed' : ' Register now '}
      </Button>
    </Card>
  );
};