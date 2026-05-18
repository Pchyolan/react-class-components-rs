import { useState } from 'react';

export function useLocalStorage(
  key: string,
  initialValue: string
) {
  const [value, setValue] = useState(() => {
    return localStorage.getItem(key) ||
      initialValue;
  });

  const setStoredValue = (
    newValue: string
  ) => {
    localStorage.setItem(key, newValue);

    setValue(newValue);
  };

  return [value, setStoredValue] as const;
}