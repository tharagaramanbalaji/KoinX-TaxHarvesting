import React from 'react';

export default function Loader() {
  return (
    <div className="loader-container">
      <div className="loader-spinner"></div>
      <p className="loader-text">Fetching portfolio holdings & tax profiles...</p>
    </div>
  );
}
