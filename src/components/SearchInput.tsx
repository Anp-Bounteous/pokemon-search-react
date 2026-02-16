import React, { useState } from "react";
import { useAppState } from "../store/appState";
import { inputCheck } from "../validation/inputCheck";

const SearchInput: React.FC = () => {
  const [input, setInput] = useState(""); // Local state for input box
  const setSearch = useAppState((state) => state.setSearch); // Get Zustand setter

  // Function to handle Search button click
  const handleSearch = () => {
    // Validate input using Zod
    const result = inputCheck.safeParse({ name: input });

    // If validation fails, show alert
    if (!result.success) {
      // Correct property: issues, not errors
      alert(result.error.issues[0].message);
      return;
    }

    // Set global search term (lowercase for consistency)
    setSearch(input.toLowerCase());
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "8px",
        marginBottom: "16px",
        justifyContent: "center",
      }}
    >
      {/* Input box controlled by React state */}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search Pokémon"
        style={{
          flex: 1,
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          fontSize: "16px",
        }}
      />

      {/* Search button */}
      <button
        onClick={handleSearch}
        style={{
          backgroundColor: "#3b82f6",
          color: "white",
          padding: "8px 16px",
          borderRadius: "4px",
          border: "none",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Search
      </button>
    </div>
  );
};

export default SearchInput;



