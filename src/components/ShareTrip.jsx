import React, { useState } from 'react';

function ShareTrip({ tripId }) {
  const [showShare, setShowShare] = useState(false);
  const shareLink = `${window.location.origin}/trip/${tripId}`;

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => alert('Copied to clipboard!'));
  };

  const handleNativeShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join my trip!',
        text: `Join my trip on Expense Splitter with this code: ${tripId}`,
        url: shareLink,
      });
    } else {
      copyToClipboard(shareLink);
    }
  };

  return (
    <div style={{ float: 'right' }}>
      <button onClick={() => setShowShare(!showShare)}>Share</button>
      {showShare && (
        <div className="card" style={{ position: 'absolute', right: '2rem', zIndex: 10 }}>
          <h3>Share this trip</h3>
          <p>Link: <input type="text" readOnly value={shareLink} /></p>
          <p>Code: <strong>{tripId}</strong></p>
          <button onClick={handleNativeShare}>Share Link</button>
          <button onClick={() => copyToClipboard(tripId)}>Copy Code</button>
        </div>
      )}
    </div>
  );
}

export default ShareTrip;