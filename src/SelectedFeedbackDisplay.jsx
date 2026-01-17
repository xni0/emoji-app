import React from 'react';

const SelectedFeedbackDisplay = (props) => {
  // If nothing is selected, do not render anything
  if (!props.selected) {
    return null;
  }

  return (
    <div style={{ marginTop: '20px', padding: '20px', border: '1px solid black' }}>
      <h3>Your Feedback:</h3>
      <p>
        {props.selected.icon} - {props.selected.label}
      </p>
    </div>
  );
};

export default SelectedFeedbackDisplay;