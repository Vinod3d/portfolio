import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

/** Floating ember orbs that drift, breathe and react to the pointer. */
export function HeroOrbs() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const orbs = gsap.utils.toArray("[data-orb]", el);

    const ctx = gsap.context(() => {
      orbs.forEach((orb, i) => {
        gsap.to(orb, {
          y: gsap.utils.random(-70, 70),
          x: gsap.utils.random(-50, 50),
          scale: gsap.utils.random(0.85, 1.25),
          duration: gsap.utils.random(6, 11),
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: i * 0.3,
        });
      });
    }, el);

    const move = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      orbs.forEach((orb, i) => {
        gsap.to(orb, {
          xPercent: nx * (12 + i * 10),
          yPercent: ny * (12 + i * 10),
          duration: 1.4,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        data-orb
        className="absolute top-[12%] left-[8%] h-64 w-64 rounded-full blur-3xl"
        style={{ background: "var(--gradient-ember)", opacity: 0.22 }}
      />
      <div
        data-orb
        className="absolute top-[45%] right-[12%] h-80 w-80 rounded-full bg-ember-soft/15 blur-3xl"
      />
      <div
        data-orb
        className="absolute bottom-[8%] left-[42%] h-52 w-52 rounded-full bg-primary/20 blur-3xl"
      />
    </div>
  );
}
