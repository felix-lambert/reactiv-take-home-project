import {useCallback, useEffect, useRef, useState} from 'react';

/**
 * Returns a boolean flag that auto-resets to `false` after `durationMs`.
 * Cleans up on unmount and resets the timer on repeated activations.
 */
export function useTemporaryFlag(durationMs: number) {
  const [active, setActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activate = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setActive(true);
    timerRef.current = setTimeout(() => {
      setActive(false);
      timerRef.current = null;
    }, durationMs);
  }, [durationMs]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return [active, activate] as const;
}
