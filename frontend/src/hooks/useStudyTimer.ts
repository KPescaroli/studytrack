import { useCallback, useEffect, useRef, useState } from 'react';

type TimerStatus = 'idle' | 'running' | 'paused';

// Tracks elapsed time using real timestamps (Date.now()) rather than
// incrementing a counter on every tick. That means the displayed value is
// always derived from `accumulatedMs + (now - startedAt)`, so re-renders,
// StrictMode double-invokes, or the parent re-rendering for unrelated
// reasons never reset or drift the timer — only Start/Pause/Reset do.
export function useStudyTimer() {
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);

  const accumulatedMsRef = useRef(0);
  const startedAtRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tick = useCallback(() => {
    const startedAt = startedAtRef.current;
    if (startedAt === null) return;
    setElapsedMs(accumulatedMsRef.current + (Date.now() - startedAt));
  }, []);

  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = setInterval(tick, 250);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [status, tick]);

  const start = useCallback(() => {
    if (status === 'running') return;
    startedAtRef.current = Date.now();
    setStatus('running');
  }, [status]);

  const pause = useCallback(() => {
    if (status !== 'running') return;
    const startedAt = startedAtRef.current;
    if (startedAt !== null) {
      accumulatedMsRef.current += Date.now() - startedAt;
    }
    startedAtRef.current = null;
    setElapsedMs(accumulatedMsRef.current);
    setStatus('paused');
  }, [status]);

  // Returns the final duration in whole seconds and resets internal state.
  const finish = useCallback(() => {
    let totalMs = accumulatedMsRef.current;
    if (status === 'running' && startedAtRef.current !== null) {
      totalMs += Date.now() - startedAtRef.current;
    }
    accumulatedMsRef.current = 0;
    startedAtRef.current = null;
    setElapsedMs(0);
    setStatus('idle');
    return Math.round(totalMs / 1000);
  }, [status]);

  const reset = useCallback(() => {
    accumulatedMsRef.current = 0;
    startedAtRef.current = null;
    setElapsedMs(0);
    setStatus('idle');
  }, []);

  return {
    status,
    elapsedSeconds: Math.floor(elapsedMs / 1000),
    start,
    pause,
    finish,
    reset,
  };
}
