'use client';

import { useSyncExternalStore } from 'react';

// Whether the looping videos are playing. One switch covers every loop on the page.
let paused = false;
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };

export function setPaused(next: boolean) { paused = next; listeners.forEach((fn) => fn()); }
export function usePaused() { return useSyncExternalStore(subscribe, () => paused, () => false); }
