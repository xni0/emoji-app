import React from 'react';

const FeedbackItem = (props) => {
  // Simple logic for the background color
  let backgroundColor = 'transparent';
  if (props.isSelected) {
    backgroundColor = '#ffeb3b'; // Yellow if selected
  }

  return (
    <button 
      onClick={() => props.onEmojiClick(props.emoji)}
      style={{ 
        fontSize: '2rem', 
        margin: '10px', 
        cursor: 'pointer',
        backgroundColor: backgroundColor,
        border: '1px solid #ccc',
        borderRadius: '5px'
      }}
    >
      {props.emoji.icon}
    </button>
  );
};

export default FeedbackItem;