import React from 'react';

export const WorkshopLiveSession = ({ sessionId }) => {
  return (
    <div className="workshop-live-session">
      <h2>Workshop Live Session</h2>
      {sessionId ? (
        <p>Viewing session: {sessionId}</p>
      ) : (
        <p>No session selected</p>
      )}
    </div>
  );
};

export default WorkshopLiveSession;
