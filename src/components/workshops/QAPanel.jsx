import React from 'react';

export const WorkshopQAPanel = ({ sessionId }) => {
  return (
    <div className="workshop-qa-panel">
      <h2>Q&A Panel</h2>
      {sessionId ? (
        <p>Questions for session: {sessionId}</p>
      ) : (
        <p>No session selected</p>
      )}
    </div>
  );
};

export default WorkshopQAPanel;
