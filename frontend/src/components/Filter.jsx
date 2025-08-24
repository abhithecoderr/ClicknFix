// src/components/Filter.jsx
import React, { useState } from "react";

const Filter = ({
  label = "Issue Type",
  placeholder = "Any",
  options = ["Garbage dump", "Pothole"],
  onOptionChange,
}) => {
  const [selectedValue, setSelectedValue] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setSelectedValue(value);

    // Call the parent's onChange handler if provided
    if (onOptionChange) {
      onOptionChange(value);
    }
  };

  return (
    <div className="flex gap-4 items-center">
      <label className="block text-lg text-white">{label}:</label>
      <select
        value={selectedValue}
        onChange={handleChange}
        className="px-2 py-1 bg-emerald-900 border border-emerald-700 rounded-md
                   text-white text-lg font-normal
                   w-fit cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-300"
      >
        <option value="" className="text-white bg-emerald-900">
          {placeholder}
        </option>
        {options.map((option) => (
          <option
            key={option}
            value={option.toLowerCase()}
            className="text-white bg-emerald-900"
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;
