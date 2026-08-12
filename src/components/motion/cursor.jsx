import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

/**
 * Custom cursor: a small ember dot with a lagging ring that grows over
 * interactive elements and shows a label for elements with data-cursor.
 */
export function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const d = dot.current;
    const r = ring.current;
    if (!d || !r) return;

    gsap.set([d, r], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3.out" });
    const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3.out" });

    let shown = false;
    const move = (e) => {
      if (!shown) {
        shown = true;
        gsap.to([d, r], { opacity: 1, duration: 0.4 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);

      const target = e.target?.closest?.("a,button,[data-cursor]");
      const next = target?.dataset['cursor'] ?? (target ? "•" : "");
      setLabel((prev) => (prev === next ? prev : next));
      gsap.to(r, {
        scale: target ? 2.6 : 1,
        borderColor: target
          ? "var(--primary)"
          : "color-mix(in oklab, var(--foreground) 45%, transparent)",
        duration: 0.45,
        ease: "expo.out",
      });
    };

    const down = () => gsap.to(r, { scale: 0.8, duration: 0.25 });
    const up = () => gsap.to(r, { scale: 1.6, duration: 0.3 });
    const leave = () => {
      shown = false;
      gsap.to([d, r], { opacity: 0, duration: 0.3 });
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    document.documentElement.classList.add("has-custom-cursor");

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-custom-cursor");
      gsap.killTweensOf([d, r]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[200]" aria-hidden="true">
      <div ref={ring} className="fixed top-0 left-0 h-9 w-9 rounded-full border border-foreground/45" />
      <div
        ref={dot}
        className="fixed top-0 left-0 flex h-1.5 w-1.5 items-center justify-center rounded-full bg-primary"
      >
        {label && label !== "•" && (
          <span className="label-mono absolute whitespace-nowrap text-foreground">{label}</span>
        )}
      </div>
    </div>
  );
}

/** Thin ember progress bar tracking page scroll. */
export function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      gsap.to(el, {
        scaleX: max > 0 ? window.scrollY / max : 0,
        duration: 0.25,
        ease: "power2.out",
        overwrite: true,
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 z-[150] h-[2px] w-full bg-transparent" aria-hidden="true">
      <div ref={ref} className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-primary to-ember-soft" />
    </div>
  );
}
