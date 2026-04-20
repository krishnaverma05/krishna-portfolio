import { useMemo } from "react";

/**
 * Detects device GPU/CPU capability.
 * Returns "low" for mobile or weak hardware, "high" otherwise.
 * Used to gate Three.js rendering — low-end devices get CSS fallbacks.
 */
export function useDeviceTier() {
  return useMemo(() => {
    const cores = navigator.hardwareConcurrency || 2;
    const memory = navigator.deviceMemory || 2; // GB, Chrome only
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);
    if (isMobile || cores <= 4 || memory <= 2) return "low";
    return "high";
  }, []);
}
