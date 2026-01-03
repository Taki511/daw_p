import React from 'react';

export const CertificatePreview = ({ certificateId }) => {
  return (
    <div className="certificate-preview">
      <h2>Certificate Preview</h2>
      {certificateId ? (
        <p>Viewing certificate: {certificateId}</p>
      ) : (
        <p>No certificate selected</p>
      )}
    </div>
  );
};

export default CertificatePreview;
