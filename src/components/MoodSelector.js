// src/components/MoodSelector.js
import React from "react";

const moods = ["😊 Happy", "😢 Sad", "😡 Angry", "😐 Neutral"];

function MoodSelector({ addMood }) {
  return (
    <div>
      <h2>Select your mood:</h2>
      {moods.map((mood) => (
        <button
          key={mood}
          onClick={() => addMood(mood)}
          className="mood"
        >
          {mood}
        </button>
      ))}
    </div>
  );
}

export default MoodSelector;
