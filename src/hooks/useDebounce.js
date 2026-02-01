import { useState, useEffect } from 'react';

/**
 * @param {any} value - The input value to debounce
 * @param {number} delay - Delay in milliseconds (e.g., 300)
 */
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set a timer to update the debounced value after the delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: If the value changes again within the delay, clear the previous timer
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}