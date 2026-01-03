import React from 'react';

export const EventList = ({ events = [] }) => {
  return (
    <div className="event-list">
      <h2>Events</h2>
      {events.length > 0 ? (
        <ul>
          {events.map((event, index) => (
            <li key={index}>{event.title}</li>
          ))}
        </ul>
      ) : (
        <p>No events available</p>
      )}
    </div>
  );
};

export default EventList;
