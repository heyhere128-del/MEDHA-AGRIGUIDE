import { useState, useEffect, useCallback } from 'react';
import { getItem, setItem } from '../services/storageService';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => getItem(key, initialValue));

  const setValue = useCallback(
    (value) => {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      setItem(key, valueToStore);
    },
    [key, storedValue]
  );

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === key) {
        setStoredValue(getItem(key, initialValue));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, initialValue]);

  return [storedValue, setValue];
}
