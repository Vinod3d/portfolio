import { Link } from "react-router";
import { useEffect, useRef } from "react";

import texture from "../assets/texture-ember.jpg";
import { capabilities, notes, projects } from "../data/portfolio";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import {
  Counter,
  Magnetic,
  Marquee,
  Parallax,
  Reveal,
  ScrubIn,
  SplitText,
  Tilt,
} from "../components/motion/primitives";
import { HeroOrbs } from "../components/motion/hero-shapes";

export default function Index() {
  const heroRef = useRef(null);
  const listRef = useRef(null);
  const capsRef = useRef(null);

  useEffect(() => {
    document.title = "Vinod Chandra — Full-Stack Developer & AI Engineer";
  }, []);

  // Hero entrance + scroll-out parallax
  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from("[data-hero-eyebrow]", { y: 20, opacity: 0, duration: 0.9 })
        .from("[data-hero-body] > *", { y: 30, opacity: 0, duration: 1, stagger: 0.12 }, 0.35);

      gsap.to("[data-hero-inner]", {
        yPercent: 16,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  // Work rows: skew-in on scroll + line draw + hover slide
  useEffect(() => {
    const el = listRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-row]", el).forEach((row) => {
        gsap.from(row, {
          y: 70,
          opacity: 0,
          skewY: 4,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 90%" },
        });
        const inner = row.querySelector("[data-row-inner]");
        if (!inner) return;
        const enter = () => gsap.to(inner, { x: 18, duration: 0.6, ease: "expo.out" });
        const leave = () => gsap.to(inner, { x: 0, duration: 0.6, ease: "expo.out" });
        row.addEventListener("pointerenter", enter);
        row.addEventListener("pointerleave", leave);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  // Capability columns rise in a staggered wave
  useEffect(() => {
    const el = capsRef.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(gsap.utils.toArray("[data-cap]", el), {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={heroRef} className="grain relative overflow-hidden border-b border-border">
        <Parallax speed={0.14} scale className="pointer-events-none absolute inset-0">
          <img
            src={texture}
            alt=""
            aria-hidden="true"
            width={1536}
            height={960}
            className="h-full w-full object-cover opacity-35"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/40" />
        <HeroOrbs />

        <div
          data-hero-inner
          className="relative mx-auto max-w-[86rem] px-6 pt-24 pb-20 md:px-10 md:pt-36 md:pb-28"
        >
          <p data-hero-eyebrow className="label-mono">
            Full-stack developer · AI engineer · est. 2019
          </p>
          <h1 className="display mt-8 max-w-5xl text-[13vw] leading-[0.86] font-medium sm:text-[9vw] lg:text-[7.5rem]">
            <SplitText as="span" className="block" text="I build systems" charDuration={1.3} />
            <span className="block">
              <SplitText as="span" text="that stay " delay={0.12} />
              <SplitText as="span" className="ember-text" text="honest" delay={0.24} />
            </span>
            <SplitText as="span" className="block" text="under load." delay={0.34} />
          </h1>

          <div data-hero-body className="mt-14 grid gap-10 border-t border-border pt-10 md:grid-cols-12">
            <p className="text-lg leading-relaxed text-muted-foreground md:col-span-6 md:col-start-6 lg:text-xl">
              Seven years shipping production software — ledgers, event pipelines, retrieval
              layers, agent runtimes. I care about the part after the demo: the evals, the
              traces, the invoice at the end of the month.
            </p>
            <div className="flex items-start gap-8 md:col-span-3">
              <Magnetic strength={0.3}>
                <Link
                  to="/work"
                  data-cursor="View work"
                  className="display border-b border-primary pb-1 text-sm text-foreground"
                >
                  Selected work →
                </Link>
              </Magnetic>
              <Magnetic strength={0.3}>
                <Link
                  to="/contact"
                  data-cursor="Say hello"
                  className="link-underline display pb-1 text-sm text-muted-foreground hover:text-foreground"
                >
                  Work with me
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-border bg-surface py-8">
        <Marquee
          items={[
            "Full-Stack Developer",
            "React",
            "TypeScript",
            "Node.js",
            "Python",
            "AI & GenAI",
            "FastAPI",
            "Three.js",
            "PostgreSQL",
            "Cloud & DevOps",
          ]}
          className="text-muted-foreground"
        />
      </div>

      <section className="mx-auto max-w-[86rem] px-6 py-20 md:px-10 md:py-28">
        <Reveal stagger className="flex items-baseline justify-between">
          <h2 className="display text-3xl md:text-4xl">Selected work</h2>
          <span className="label-mono">
            <Counter value={4} suffix=" projects" />
          </span>
        </Reveal>

        <ul ref={listRef} className="mt-12">
          {projects.map((p, i) => (
            <li key={p.slug} data-row className="border-t border-border last:border-b">
              <Link
                to={`/work/${p.slug}`}
                data-cursor="Open case study"
                className="group grid gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <span className="label-mono md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  data-row-inner
                  className="display text-3xl transition-colors group-hover:text-primary md:col-span-4 md:text-4xl"
                >
                  {p.title}
                </h3>
                <p className="text-muted-foreground md:col-span-5">{p.summary}</p>
                <span className="label-mono md:col-span-2 md:text-right">{p.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-surface">
        <div
          ref={capsRef}
          className="mx-auto grid max-w-[86rem] gap-10 px-6 py-20 md:grid-cols-4 md:px-10"
        >
          {capabilities.map((c) => (
            <div key={c.label} data-cap>
              <p className="label-mono">{c.label}</p>
              <ul className="mt-4 space-y-1.5">
                {c.items.map((item) => (
                  <li key={item} className="text-lg">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[86rem] px-6 py-20 md:px-10 md:py-28">
        <Reveal stagger className="flex items-baseline justify-between">
          <h2 className="display text-3xl md:text-4xl">Recent notes</h2>
          <Link
            to="/notes"
            data-cursor="All notes"
            className="link-underline text-sm text-muted-foreground hover:text-foreground"
          >
            All notes
          </Link>
        </Reveal>
        <ul className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2">
          {notes.slice(0, 2).map((n) => (
            <li key={n.slug} className="bg-background">
              <ScrubIn>
                <Tilt className="h-full p-8">
                  <p className="label-mono">
                    {n.date} · {n.readingTime}
                  </p>
                  <h3 className="display mt-4 text-2xl">{n.title}</h3>
                  <p className="mt-3 text-muted-foreground">{n.excerpt}</p>
                </Tilt>
              </ScrubIn>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
