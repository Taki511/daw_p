import React from 'react';

export const EventDetails = ({ eventId }) => {
  return (
    <div className="event-details">
      <h2>Event Details</h2>
      {eventId ? (
        <p>Viewing event: {eventId}</p>
      ) : (
        <p>Loading event details...</p>
      )}
    </div>
  );
};

export default EventDetails;
