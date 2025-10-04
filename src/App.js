// src/App.js
import React, { useState } from "react";
import MoodSelector from "./components/MoodSelector";
import MoodHistory from "./components/MoodHistory";
import Quote from "./components/Quote";
import "./App.css";

function App() {
  const [moodHistory, setMoodHistory] = useState([]);

  const addMood = (mood) => {
    const timestamp = new Date().toLocaleString();
    setMoodHistory([{ mood, timestamp }, ...moodHistory]);
  };

  return (
    <div className="App">
      <h1>Mood Tracker</h1>
      <MoodSelector addMood={addMood} />
      <MoodHistory history={moodHistory} />
      <Quote />
    </div>
  );
}

export default App;
