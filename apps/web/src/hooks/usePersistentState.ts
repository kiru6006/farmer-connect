import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

/**
 * Shared localStorage-backed state hook with safe merge and quota-overflow handling.
 * Preserves existing storage keys so persisted user data is never lost.
 */
export function usePersistentState<T extends object>(
  storageKey: string,
  initialState: T
): [T, Dispatch<SetStateAction<T>>, string | null] {
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return initialState;
      return { ...initialState, ...JSON.parse(raw) };
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      if (storageWarning) setStorageWarning(null);
    } catch {
      setStorageWarning('Local storage limit reached (large photos kept in memory for this session only).');
    }
  }, [storageKey, state, storageWarning]);

  return [state, setState, storageWarning];
}
