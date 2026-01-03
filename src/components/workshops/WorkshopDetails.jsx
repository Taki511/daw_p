import React from 'react';

export const WorkshopDetails = ({ workshopId }) => {
  return (
    <div className="workshop-details">
      <h2>Workshop Details</h2>
      {workshopId ? (
        <p>Viewing workshop: {workshopId}</p>
      ) : (
        <p>Loading workshop details...</p>
      )}
    </div>
  );
};

export default WorkshopDetails;
