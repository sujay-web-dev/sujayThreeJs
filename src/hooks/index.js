import { useEffect, useRef, useState } from "react";

export const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);
    setMatches(mediaQuery.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, [query]);

  return matches;
};

const isSlowNetwork = () => {
  const connection = typeof navigator !== "undefined" ? navigator.connection : undefined;
  return !!connection && (connection.saveData || /(^|-)2g$|^3g$/.test(connection.effectiveType || ""));
};

// Procedural (code-only) 3D: fine on any device, unless the visitor asked
// for reduced motion or reduced data.
export const useCanAnimate3D = () => {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  return !reducedMotion && !isSlowNetwork();
};

// Model-based 3D (downloads .gltf files): larger screens only.
export const useCan3D = () => {
  const isLarge = useMediaQuery("(min-width: 1024px)");
  return useCanAnimate3D() && isLarge;
};

// Tracks whether the element is currently on screen (used to pause render loops).
export const useInView = (rootMargin = "0px") => {
  const ref = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (!ref.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, inView];
};

// Becomes true once (and stays true) when the element scrolls near the viewport.
export const useInViewOnce = (rootMargin = "200px") => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (inView || !ref.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [inView, rootMargin]);

  return [ref, inView];
};

// Becomes true after the page has finished loading and the browser is idle,
// so heavy, non-critical work does not compete with the first paint.
export const useAfterPageLoad = (enabled = true) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    let idleId;
    let timeoutId;
    const schedule = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setReady(true), { timeout: 2000 });
      } else {
        timeoutId = window.setTimeout(() => setReady(true), 300);
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [enabled]);

  return ready;
};
