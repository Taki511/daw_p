import React from 'react';

export const WorkshopRegisterEvent = ({ workshopId }) => {
  return (
    <div className="workshop-register-event">
      <h2>Register for Workshop</h2>
      {workshopId ? (
        <p>Registering for workshop: {workshopId}</p>
      ) : (
        <p>Select a workshop to register</p>
      )}
    </div>
  );
};

export default WorkshopRegisterEvent;
