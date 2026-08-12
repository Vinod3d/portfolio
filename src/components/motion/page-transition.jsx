import { useLocation } from "react-router";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

/** Ember panel wipe + content fade on every route change. */
export function PageTransition({ children }) {
  const location = useLocation();
  const pathname = location.pathname;
  const wipe = useRef(null);
  const content = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const w = wipe.current;
    const c = content.current;
    if (!w || !c) return;

    const tl = gsap.timeline();
    if (!first.current) {
      tl.fromTo(
        w.children,
        { scaleY: 0, transformOrigin: "bottom" },
        { scaleY: 1, duration: 0.45, ease: "power3.inOut", stagger: 0.05 },
      ).to(w.children, {
        scaleY: 0,
        transformOrigin: "top",
        duration: 0.5,
        ease: "power3.inOut",
        stagger: 0.05,
      });
    }
    first.current = false;
    tl.fromTo(
      c,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", clearProps: "transform" },
      "-=0.45",
    );
    window.scrollTo({ top: 0 });
    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <>
      <div ref={wipe} className="pointer-events-none fixed inset-0 z-[180] flex" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-full flex-1 scale-y-0 bg-primary/90" />
        ))}
      </div>
      <div ref={content}>{children}</div>
    </>
  );
}
