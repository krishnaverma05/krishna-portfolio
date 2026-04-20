import { createContext, useContext } from "react";
import { useDeviceTier } from "../hooks/useDeviceTier";

const PerformanceContext = createContext("high");

/**
 * Provides device tier ("low" | "high") to all child components.
 * Three.js components use this to decide whether to render 3D or CSS fallback.
 */
export function PerformanceProvider({ children }) {
  const tier = useDeviceTier();
  return (
    <PerformanceContext.Provider value={tier}>
      {children}
    </PerformanceContext.Provider>
  );
}

export function usePerformance() {
  return useContext(PerformanceContext);
}
