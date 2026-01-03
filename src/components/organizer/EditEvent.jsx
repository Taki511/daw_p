import React from 'react';

export const EditEvent = ({ eventId }) => {
  return (
    <div className="edit-event">
      <h2>Edit Event</h2>
      {eventId ? (
        <p>Editing event: {eventId}</p>
      ) : (
        <p>Loading event...</p>
      )}
    </div>
  );
};

export default EditEvent;
