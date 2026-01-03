import React from 'react';

export const SessionsManagement = ({ eventId }) => {
  return (
    <div className="sessions-management">
      <h2>Sessions Management</h2>
      {eventId ? (
        <p>Managing sessions for event: {eventId}</p>
      ) : (
        <p>Loading sessions...</p>
      )}
    </div>
  );
};

export default SessionsManagement;
