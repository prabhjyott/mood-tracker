// src/components/Quote.js
import React, { useState } from "react";

const quotes = [
  "Keep going, you’re doing great!",
  "Every day is a new opportunity.",
  "Stay positive, work hard, make it happen.",
  "You are stronger than you think."
];

function Quote() {
  const [quote, setQuote] = useState("");

  const showQuote = () => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(random);
  };

  return (
    <div className="quote">
      <button onClick={showQuote} className="quote-btn">Show Motivational Quote</button>
      {quote && <p>{quote}</p>}
    </div>
  );
}

export default Quote;
