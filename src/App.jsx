import React, { useState } from 'react';
import FeedbackList from './FeedbackList';
import SelectedFeedbackDisplay from './SelectedFeedbackDisplay';
import './App.css'; 

const App = () => {
  // List of emoji options (Data)
  const emojis = [
    { id: 1, icon: '😊', label: 'Happy' },
    { id: 2, icon: '😐', label: 'Neutral' },
    { id: 3, icon: '😢', label: 'Sad' },
    { id: 4, icon: '🤔', label: 'Thinking' },
  ];

  // State to store the selected feedback
  const [selectedFeedback, setSelectedFeedback] = useState(null);

  // Logic: Function to update the state when an emoji is clicked
  const handleSelect = (emoji) => {
    console.log("User selected:", emoji.label); // Debug log to check the flow
    setSelectedFeedback(emoji);
  };

  // Bonus: Function to reset the selection
  const resetFeedback = () => {
    setSelectedFeedback(null);
  };

  return (
    <div className="App" style={{ textAlign: 'center', padding: '20px' }}>
      <h1>How was your experience?</h1>
      
      {/* Passing props to the list component */}
      <FeedbackList 
        emojis={emojis} 
        onSelect={handleSelect} 
        currentSelection={selectedFeedback}
      />

      <SelectedFeedbackDisplay selected={selectedFeedback} />

      {/* Bonus: Reset Button - Only visible if an emoji is selected */}
      {selectedFeedback && (
        <button onClick={resetFeedback} style={{ marginTop: '15px' }}>
          Reset Feedback
        </button>
      )}
    </div>
  );
};

export default App;