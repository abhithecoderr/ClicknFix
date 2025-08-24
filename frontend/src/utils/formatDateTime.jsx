// src/utils/formatDateTime.js

/**
 * Formats a date string into "Oct 4, 2024 • 3:45 PM"
 * @param {string|Date} dateString - ISO date string or Date object
 * @returns {string} Formatted date-time string
 */
export const formatDateTime = (dateString) => {
  if (!dateString) return "Invalid Date";

  const date = new Date(dateString);

  // Check if it's a valid date
  if (isNaN(date.getTime())) {
    return "Invalid Date";
  }

  const options = {
    year: "numeric",
    month: "short", // "Oct"
    day: "numeric", // "4"
    hour: "2-digit", // "3"
    minute: "2-digit", // "45"
  };

  // Format: "Oct 4, 2024, 3:45 PM" → then replace ", " after year with " • "
  return new Intl.DateTimeFormat("en-US", options)
    .format(date)
    .replace(",", " •");
};
