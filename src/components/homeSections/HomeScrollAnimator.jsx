"use client";

import { useEffect, useRef } from "react";

/**
 * Observes direct section children inside the home container and reveals each
 * below-the-fold section with a smooth 3D perspective transition on scroll.
 * Above-the-fold (first child) stays immediately visible for fast LCP.
 */
export default function HomeScrollAnimator({ className, children }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealImmediately = (el) => {
      el.setAttribute("data-reveal", "visible");
    };

    const observer =
      !prefersReduced && "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  revealImmediately(entry.target);
                  observer.unobserve(entry.target);
                }
              }
            },
            {
              threshold: 0.08,
              rootMargin: "0px 0px -50px 0px",
            }
          )
        : null;

    const registerChildren = () => {
      const items = Array.from(container.children);
      items.forEach((child, index) => {
        if (child.getAttribute("data-reveal") === "visible") return;

        // Keep the hero (first section) and reduced-motion users immediately visible
        if (index === 0 || prefersReduced || !observer) {
          revealImmediately(child);
          return;
        }

        const rect = child.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          revealImmediately(child);
          return;
        }

        if (!child.hasAttribute("data-reveal")) {
          child.setAttribute("data-reveal", "pending");
          observer.observe(child);
        }
      });
    };

    registerChildren();

    // Watch for lazy-loaded dynamic() sections mounting into the container
    const mutationObserver = new MutationObserver(() => {
      registerChildren();
    });
    mutationObserver.observe(container, { childList: true });

    return () => {
      mutationObserver.disconnect();
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
