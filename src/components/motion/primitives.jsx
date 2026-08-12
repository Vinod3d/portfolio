import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../../lib/gsap";

/** Fades + rises children on scroll. `stagger` targets direct children. */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  stagger = false,
  y = 44,
  blur = true,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const targets = stagger ? Array.from(el.children) : [el];
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y,
        opacity: 0,
        filter: blur ? "blur(10px)" : "none",
        duration: 1.15,
        delay,
        ease: "expo.out",
        stagger: stagger ? 0.09 : 0,
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, stagger, y, blur]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Splits text into words+chars and animates them in on scroll. */
export function SplitText({
  text,
  className,
  as: Tag = "span",
  delay = 0,
  charDuration = 1.1,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const chars = el.querySelectorAll("[data-char]");
    const ctx = gsap.context(() => {
      gsap.from(chars, {
        yPercent: 118,
        rotate: 6,
        duration: charDuration,
        delay,
        ease: "expo.out",
        stagger: 0.028,
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, charDuration, text]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((word, wi) => (
        <span key={`${word}-${wi}`} className="inline-flex overflow-hidden whitespace-nowrap py-[0.06em]">
          {Array.from(word).map((char, ci) => (
            <span key={ci} data-char className="inline-block will-change-transform">
              {char}
            </span>
          ))}
          <span className="inline-block">&nbsp;</span>
        </span>
      ))}
    </Tag>
  );
}

/** Vertical parallax driven by scroll position. */
export function Parallax({
  children,
  className,
  speed = 0.2,
  scale = false,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -speed * 100, ...(scale ? { scale: 1.18 } : {}) },
        {
          yPercent: speed * 100,
          ...(scale ? { scale: 1 } : {}),
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [speed, scale]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

/** Magnetic hover — element leans toward the pointer. */
export function Magnetic({ children, className, strength = 0.35 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });

    const move = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      gsap.killTweensOf(el);
    };
  }, [strength]);

  return (
    <span ref={ref} className={className} style={{ display: "inline-block" }}>
      {children}
    </span>
  );
}

/** Infinite marquee whose speed and direction react to scroll velocity. */
export function Marquee({
  items,
  className,
  speed = 60,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const track = el.querySelector("[data-track]");
    if (!track || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const half = track.scrollWidth / 2;
      const tween = gsap.to(track, {
        x: -half,
        duration: half / speed,
        ease: "none",
        repeat: -1,
        modifiers: { x: (v) => `${parseFloat(v) % half}px` },
      });
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          tween.timeScale(gsap.utils.clamp(0.4, 5, 1 + Math.abs(self.getVelocity()) / 900));
          gsap.to(tween, { timeScale: 1, duration: 1.4, overwrite: true, delay: 0.1 });
        },
      });
    }, el);
    return () => ctx.revert();
  }, [speed]);

  const loop = [...items, ...items];

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <div data-track className="flex w-max items-center gap-10 will-change-transform">
        {loop.map((item, i) => (
          <span key={i} className="display flex items-center gap-10 text-4xl md:text-6xl">
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Counts a number up when it scrolls into view. */
export function Counter({
  value,
  suffix = "",
  className,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.textContent = `${value}${suffix}`;
      return;
    }
    const state = { n: 0 };
    const ctx = gsap.context(() => {
      gsap.to(state, {
        n: value,
        duration: 2,
        ease: "expo.out",
        onUpdate: () => {
          el.textContent = `${Math.round(state.n)}${suffix}`;
        },
        scrollTrigger: { trigger: el, start: "top 92%" },
      });
    }, el);
    return () => ctx.revert();
  }, [value, suffix]);

  return <span ref={ref} className={className}>{`0${suffix}`}</span>;
}

/** Rotates/scales an element as it scrubs through the viewport. */
export function ScrubIn({
  children,
  className,
  from = { scale: 0.9, rotate: -3, opacity: 0.2 },
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el, from, {
        scale: 1,
        rotate: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 92%", end: "top 45%", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, [from]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** 3D tilt on pointer move. */
export function Tilt({ children, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const rx = gsap.quickTo(el, "rotateX", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(el, "rotateY", { duration: 0.5, ease: "power3.out" });

    const move = (e) => {
      const r = el.getBoundingClientRect();
      rx(-((e.clientY - (r.top + r.height / 2)) / r.height) * 12);
      ry(((e.clientX - (r.left + r.width / 2)) / r.width) * 12);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ perspective: "900px", transformStyle: "preserve-3d" }}>
      {children}
    </div>
  );
}
