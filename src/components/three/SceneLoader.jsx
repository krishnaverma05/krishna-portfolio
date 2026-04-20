import { Suspense } from "react";
import { useInView } from "@/hooks/useInView";
import { usePerformance } from "@/context/PerformanceContext";

/**
 * Static CSS fallback shown on low-end devices or before canvas loads.
 */
function CanvasFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Radial gold glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.08)_0%,transparent_70%)]" />
      {/* Subtle animated particles using CSS */}
      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-gold/20 rounded-full animate-pulse-slow" />
      <div className="absolute top-1/3 right-1/3 w-0.5 h-0.5 bg-gold/15 rounded-full animate-pulse-slow" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-gold/10 rounded-full animate-pulse-slow" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 right-1/4 w-0.5 h-0.5 bg-rose/15 rounded-full animate-pulse-slow" style={{ animationDelay: "0.5s" }} />
      <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-teal/10 rounded-full animate-pulse-slow" style={{ animationDelay: "1.5s" }} />
    </div>
  );
}

/**
 * Wrapper that gates 3D rendering based on device capability and viewport visibility.
 * Low-end devices get a CSS gradient fallback. High-end devices load the 3D scene
 * only when the container scrolls into view.
 */
export function SceneLoader({ component: Component, ...props }) {
  const { ref, inView } = useInView({ threshold: 0.1, once: true });
  const tier = usePerformance();

  return (
    <div ref={ref} className="absolute inset-0">
      {tier === "low" ? (
        <CanvasFallback />
      ) : inView ? (
        <Suspense fallback={<CanvasFallback />}>
          <Component {...props} />
        </Suspense>
      ) : (
        <CanvasFallback />
      )}
    </div>
  );
}
