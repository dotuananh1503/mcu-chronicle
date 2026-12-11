import { useEffect, useState } from 'react';

export function useStored(key, initialValue) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initialValue; }
    catch { return initialValue; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch { /* The archive still works when storage is unavailable. */ }
  }, [key, value]);
  return [value, setValue];
}

export function toggleSaved(setValue, id) {
  setValue(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
}
