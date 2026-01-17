import React from 'react';
import FeedbackItem from './FeedbackItem';

const FeedbackList = (props) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      {props.emojis.map((emoji) => {
        
        // Check if this emoji is the selected one
        let isSelected = false;
        
        // Check if currentSelection exists to avoid errors
        if (props.currentSelection && props.currentSelection.id === emoji.id) {
          isSelected = true;
        }

        return (
          <FeedbackItem 
            key={emoji.id} 
            emoji={emoji} 
            onEmojiClick={props.onSelect}
            isSelected={isSelected} 
          />
        );
      })}
    </div>
  );
};

export default FeedbackList;