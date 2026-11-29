import { useEffect, useState } from 'react';

import { demoReferenceTime } from '~/demo/packs';

/**
 * Demo time: starts at the fixed reference instant (so server and first client render agree)
 * and advances with the real clock after mount.
 */
export function useDemoClock(intervalMs: number): number {
  const [now, setNow] = useState(demoReferenceTime);

  useEffect(() => {
    const mountedAt = Date.now();
    const tick = () => setNow(demoReferenceTime + (Date.now() - mountedAt));
    const timer = setInterval(tick, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return now;
}
