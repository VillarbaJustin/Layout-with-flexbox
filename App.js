import React, { useState } from "react";

function App() {
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const options = [
    { id: 1, text: "Option A", correct: true },
    { id: 2, text: "Option B", correct: false },
    { id: 3, text: "Option C", correct: false },
  ];

  const handleSelect = (option) => {
    setSelected(option.id);
    setShowExplanation(true);
  };

  const handleReset = () => {
    setSelected(null);
    setShowExplanation(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Quiz Example
        </h1>
        
        <div className="space-y-4 mb-6">
          {options.map((option) => (
            <div
              key={option.id}
              className={`
                p-6 rounded-lg cursor-pointer transition-all duration-300 transform hover:scale-105
                ${
                  selected === option.id
                    ? option.correct
                      ? "bg-green-500 text-white shadow-lg"
                      : "bg-red-500 text-white shadow-lg"
                    : "bg-white hover:bg-gray-50 shadow-md"
                }
              `}
              onClick={() => handleSelect(option)}
            >
              <div className="text-lg font-medium">{option.text}</div>
            </div>
          ))}
        </div>

        {showExplanation && (
          <div
            className={`
              p-6 rounded-lg mb-6 text-center text-lg font-medium shadow-lg
              ${
                options.find((o) => o.id === selected)?.correct
                  ? "bg-green-100 text-green-800 border-2 border-green-300"
                  : "bg-red-100 text-red-800 border-2 border-red-300"
              }
            `}
          >
            {options.find((o) => o.id === selected)?.correct
              ? "✓ Correct! Good job."
              : "✗ Wrong. Try again."}
          </div>
        )}

        <div className="text-center">
          <button
            onClick={handleReset}
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-medium 
                     hover:bg-indigo-700 transition-colors duration-200 shadow-md
                     hover:shadow-lg transform hover:scale-105"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;