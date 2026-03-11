import { useState } from 'react';

/**
 * A custom hook to toggle a boolean value.
 * @param {boolean} initialValue - The initial value of the toggle.
 * @returns {[boolean, function, function, function]} - [value, toggle, setTrue, setFalse]
 */
export const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);

  const toggle = () => setValue((prev) => !prev);
  const setTrue = () => setValue(true);
  const setFalse = () => setValue(false);

  return [value, toggle, setTrue, setFalse];
};
