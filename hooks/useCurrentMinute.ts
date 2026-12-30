"use client";

import { useSyncExternalStore } from "react";

const MINUTE_MS = 60_000;

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, MINUTE_MS / 2);
  return () => clearInterval(timer);
};
const getSnapshot = () => Math.floor(Date.now() / MINUTE_MS) * MINUTE_MS;
const getServerSnapshot = () => null;

/** Current time to the minute, or null while server rendering and hydrating */
export function useCurrentMinute(): number | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
