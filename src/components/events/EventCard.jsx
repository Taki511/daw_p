import React from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';

export const EventCard = ({ event }) => {
  return (
    <Card hoverable onClick={() => window.location.href = `/events/${event.id}`}>
      <div style={{ marginBottom: '16px' }}>
        <img 
          src={event.image} 
          alt={event.title}
          style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px' }}
        />
      </div>
      
      <div style={{ marginBottom: '4px', fontSize: '12px', color: '#667eea', fontWeight: '600' }}>
        {event.category}
      </div>
      
      <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#2d3748' }}>
        {event.title}
      </h3>
      
      <p style={{ fontSize: '14px', color: '#718096', marginBottom: '16px', lineHeight: '1.5' }}>
        {event.description}
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ fontSize: '13px', color: '#718096' }}>
          📅 {new Date(event.date).toLocaleDateString('ar')}
        </div>
        <div style={{ fontSize: '13px', color: '#718096' }}>
          📍 {event.location}
        </div>
      </div>
      
      <Button 
        fullWidth 
        onClick={(e) => {
          e.stopPropagation();
          window.location.href = `/events/${event.id}`;
        }}
      >
        View Details
      </Button>
    </Card>
  );
};