import { useEffect, useRef, useState } from "react";

/**
 * IntersectionObserver wrapper.
 * @param {Object} options
 * @param {number} options.threshold - 0 to 1
 * @param {boolean} options.once - If true, stops observing after first intersection
 * @param {string} options.rootMargin - CSS margin string
 * @returns {{ ref: React.RefObject, inView: boolean }}
 */
export function useInView({ threshold = 0.1, once = false, rootMargin = "0px" } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isIntersecting = entry.isIntersecting;
        setInView(isIntersecting);
        if (isIntersecting && once) {
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, once, rootMargin]);

  return { ref, inView };
}
