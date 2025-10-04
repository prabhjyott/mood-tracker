// src/components/MoodHistory.js
import React from "react";

function MoodHistory({ history }) {
  if (history.length === 0) return <p>No moods tracked yet.</p>;

  return (
    <div className="mood-history">
      <h2>Mood History:</h2>
      <ul>
        {history.map((entry, index) => (
          <li key={index}>
            {entry.timestamp}: {entry.mood}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MoodHistory;
