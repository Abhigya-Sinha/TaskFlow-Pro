import React, { useState } from "react";

export default function SearchBar({ onSearch, disabled = false }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleaned = inputValue.trim();
    if (!cleaned) return;
    onSearch(cleaned);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit} aria-label="City search">
      <label htmlFor="city-input" className="sr-only">
        City Name
      </label>
      <input
        id="city-input"
        type="text"
        className="search-input"
        placeholder="Enter a city (e.g., Bhopal, Indore, Bengaluru)..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        disabled={disabled}
      />
      <button type="submit" className="search-btn" disabled={disabled}>
        {disabled ? "Searching..." : "Search"}
      </button>
    </form>
  );
}
