import React from 'react';

export const LiveSession = ({ sessionId }) => {
  return (
    <div className="live-session">
      <h2>Live Session</h2>
      {sessionId ? (
        <p>Viewing session: {sessionId}</p>
      ) : (
        <p>No session selected</p>
      )}
    </div>
  );
};

export default LiveSession;
