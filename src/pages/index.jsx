import { Link } from "react-router";
import { useEffect, useRef } from "react";

import texture from "../assets/texture-ember.jpg";
import heroImg from "../assets/hero.png";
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

import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaCode,
  FaDatabase,
  FaBrain,
  FaDesktop,
} from "react-icons/fa";
import {
  SiTypescript,
  SiFastapi,
  SiPostgresql,
  SiCloudflare,
} from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";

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
        .from(
          "[data-hero-body] > *",
          { y: 30, opacity: 0, duration: 1, stagger: 0.12 },
          0.35,
        );

      gsap.to("[data-hero-inner]", {
        yPercent: 16,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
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
        const enter = () =>
          gsap.to(inner, { x: 18, duration: 0.6, ease: "expo.out" });
        const leave = () =>
          gsap.to(inner, { x: 0, duration: 0.6, ease: "expo.out" });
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
      <section ref={heroRef} className="grain relative overflow-hidden">
        <Parallax
          speed={0.14}
          scale
          className="pointer-events-none absolute inset-0"
        >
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
        <img
          src={heroImg}
          alt=""
          aria-hidden="true"
          className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 h-full object-contain object-right pointer-events-none select-none z-0 opacity-25 lg:opacity-85 mix-blend-screen"
        />

        <div
          data-hero-inner
          className="relative mx-auto max-w-[86rem] px-6 pt-24 pb-20 md:px-10 md:pt-32 md:pb-24"
        >
          <div className="relative min-h-[500px] lg:min-h-[560px] flex items-center">
            <div className="relative z-10 w-full lg:w-[58%] flex flex-col items-start text-left">
              <p
                data-hero-eyebrow
                className="label-mono text-primary font-bold tracking-[0.25em] text-[10px] md:text-xs"
              >
                FULL-STACK DEVELOPER • AI ENGINEER • EST. 2019
              </p>
              <h1 className="display mt-6 max-w-2xl text-[10vw] leading-[0.9] font-medium sm:text-[7vw] lg:text-[4.6rem] xl:text-[5.2rem] tracking-tight">
                <SplitText
                  as="span"
                  className="block"
                  text="I build systems"
                  charDuration={1.3}
                />
                <span className="block">
                  <SplitText as="span" text="that stay " delay={0.12} />
                  <SplitText
                    as="span"
                    className="ember-text"
                    text="honest"
                    delay={0.24}
                  />
                </span>
                <SplitText
                  as="span"
                  className="block"
                  text="under load."
                  delay={0.34}
                />
              </h1>

              <div
                data-hero-body
                className="mt-8 border-t border-border/40 pt-8 w-full"
              >
                <p className="text-base leading-relaxed text-muted-foreground lg:text-lg max-w-xl">
                  Seven years shipping production software — ledgers, event
                  pipelines, retrieval layers, agent runtimes. I care about the
                  part after the demo: the evals, the traces, the invoice at the
                  end of the month.
                </p>
                <div className="mt-8 flex items-center gap-8">
                  <Magnetic strength={0.2}>
                    <Link
                      to="/work"
                      data-cursor="View work"
                      className="border border-primary/40 hover:border-primary text-foreground font-medium text-xs md:text-sm rounded-md px-5 py-2.5 bg-neutral-950/40 hover:bg-neutral-900 transition-all flex items-center gap-2"
                    >
                      Selected work →
                    </Link>
                  </Magnetic>
                  <Magnetic strength={0.2}>
                    <Link
                      to="/contact"
                      data-cursor="Say hello"
                      className="text-xs md:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                    >
                      Work with me{" "}
                      <span className="h-1.5 w-1.5 rounded-full bg-primary inline-block" />
                    </Link>
                  </Magnetic>
                </div>

                {/* TRUSTED BY */}
                <div className="mt-12 w-full">
                  <p className="label-mono text-[10px] text-muted-foreground/60 tracking-wider">
                    Trusted by
                  </p>
                  <div className="mt-4 flex flex-wrap gap-6 md:gap-8 items-center text-muted-foreground/45 text-2xl">
                    <FaReact
                      className="hover:text-primary transition-colors duration-300 cursor-pointer"
                      title="React"
                    />
                    <FaNodeJs
                      className="hover:text-primary transition-colors duration-300 cursor-pointer"
                      title="Node.js"
                    />
                    <FaPython
                      className="hover:text-primary transition-colors duration-300 cursor-pointer"
                      title="Python"
                    />
                    <SiTypescript
                      className="hover:text-primary transition-colors duration-300 cursor-pointer text-xl"
                      title="TypeScript"
                    />
                    <SiFastapi
                      className="hover:text-primary transition-colors duration-300 cursor-pointer"
                      title="FastAPI"
                    />
                    <SiPostgresql
                      className="hover:text-primary transition-colors duration-300 cursor-pointer"
                      title="PostgreSQL"
                    />
                    <TbBrandOpenai
                      className="hover:text-primary transition-colors duration-300 cursor-pointer"
                      title="OpenAI"
                    />
                    <SiCloudflare
                      className="hover:text-primary transition-colors duration-300 cursor-pointer"
                      title="Cloudflare"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE DIVIDER */}
      <div className="overflow-hidden border-y border-primary/30 bg-[#0c0c0c] py-5">
        <Marquee
          items={[
            "Node.js",
            "Python",
            "AI & GenAI",
            "FastAPI",
            "Three.js",
            "Postgres",
            "TypeScript",
            "Docker",
          ]}
          className="text-muted-foreground/80 font-medium"
        />
      </div>

      {/* SELECTED WORK SECTION */}
      <section className="mx-auto max-w-[86rem] px-6 py-20 md:px-10 md:py-28">
        <Reveal
          stagger
          className="flex items-baseline justify-between border-b border-border/40 pb-4 mb-8"
        >
          <h2 className="display text-3xl md:text-4xl font-bold tracking-tight">
            Selected work
          </h2>
          <span className="label-mono text-xs text-muted-foreground/60">
            <Counter value={4} suffix=" PROJECTS" />
          </span>
        </Reveal>

        <ul ref={listRef} className="mt-8 space-y-px bg-border/20">
          {projects.map((p, i) => (
            <li
              key={p.slug}
              data-row
              className="border-b border-border/40 last:border-b-0"
            >
              <Link
                to={`/work/${p.slug}`}
                data-cursor="Open case study"
                className="group flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between md:gap-6 hover:bg-white/[0.01] px-2 transition-colors rounded-lg"
              >
                {/* Left side: Index, Thumbnail, Text */}
                <div className="flex items-center gap-6 flex-1 min-w-0">
                  <span className="label-mono text-primary text-sm font-semibold shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {p.image && (
                    <div className="w-24 h-16 md:w-32 md:h-20 rounded-lg overflow-hidden border border-border/30 bg-neutral-900 shrink-0 transition-transform duration-500 group-hover:scale-105">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3
                      data-row-inner
                      className="display text-xl md:text-2xl font-bold transition-colors group-hover:text-primary text-foreground"
                    >
                      {p.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 max-w-lg leading-relaxed line-clamp-2 md:line-clamp-none">
                      {p.summary}
                    </p>
                  </div>
                </div>

                {/* Right side: Tech tags, Year & Arrow */}
                <div className="flex flex-wrap items-center gap-6 shrink-0 md:justify-end">
                  <div className="flex flex-wrap gap-2 md:justify-end max-w-xs md:max-w-md">
                    {p.stack.map((tag) => (
                      <span
                        key={tag}
                        className="bg-neutral-900 border border-neutral-800/60 text-[11px] text-muted-foreground px-2.5 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-sm font-medium pl-2">
                    <span className="label-mono text-muted-foreground/60">
                      {p.year}
                    </span>
                    <span className="text-primary text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* CAPABILITIES SECTION */}
      <section className="mx-auto max-w-[86rem] px-6 py-12 md:px-10">
        <div className="relative border border-border bg-[#0f0f0f] rounded-xl p-8 md:p-12 overflow-hidden shadow-2xl">
          {/* Decorative Dot Grids */}
          <div
            className="absolute top-0 left-0 w-40 h-40 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(var(--color-primary) 1.5px, transparent 1.5px)",
              backgroundSize: "10px 10px",
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-40 h-40 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(var(--color-primary) 1.5px, transparent 1.5px)",
              backgroundSize: "10px 10px",
            }}
          />

          <div
            ref={capsRef}
            className="relative z-10 grid gap-12 sm:grid-cols-2 md:grid-cols-4"
          >
            {capabilities.map((c) => {
              // Icon mapping
              let Icon = FaCode;
              if (c.label === "Systems") Icon = FaDatabase;
              else if (c.label === "AI") Icon = FaBrain;
              else if (c.label === "Frontend") Icon = FaDesktop;

              return (
                <div
                  key={c.label}
                  data-cap
                  className="flex flex-col items-start group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-primary/20">
                    <Icon className="text-primary text-lg" />
                  </div>
                  <p className="label-mono text-xs text-primary/80 font-bold tracking-wider mb-4">
                    {c.label}
                  </p>
                  <ul className="space-y-2.5 w-full">
                    {c.items.map((item) => (
                      <li
                        key={item}
                        className="text-base text-foreground/80 hover:text-foreground transition-colors duration-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RECENT NOTES SECTION */}
      <section className="mx-auto max-w-[86rem] px-6 py-20 md:px-10 md:py-28">
        <Reveal
          stagger
          className="flex items-baseline justify-between border-b border-border/40 pb-4 mb-10"
        >
          <h2 className="display text-3xl md:text-4xl font-bold tracking-tight">
            Recent notes
          </h2>
          <Link
            to="/notes"
            data-cursor="All notes"
            className="link-underline text-sm text-muted-foreground hover:text-foreground flex items-center gap-1.5"
          >
            All notes <span className="text-primary">→</span>
          </Link>
        </Reveal>

        <ul className="grid gap-6 sm:grid-cols-2">
          {notes.slice(0, 2).map((n, idx) => {
            const glowClass =
              idx === 0
                ? "from-primary to-orange-600"
                : "from-purple-500 to-indigo-600";

            return (
              <li
                key={n.slug}
                className="group relative bg-[#0f0f0f] border border-border/30 rounded-xl overflow-hidden shadow-lg hover:border-border/60 transition-all duration-300"
              >
                {/* Left accent border glow */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b ${glowClass}`}
                />

                {/* Decorative dot grid on right */}
                <div
                  className="absolute right-0 top-0 bottom-0 w-24 opacity-[0.04] pointer-events-none"
                  style={{
                    backgroundImage:
                      "radial-gradient(var(--color-primary) 1.5px, transparent 1.5px)",
                    backgroundSize: "10px 10px",
                  }}
                />

                <ScrubIn>
                  <Tilt className="h-full p-8 flex flex-col justify-between min-h-[220px]">
                    <div>
                      <p className="label-mono text-[10px] text-muted-foreground/60 tracking-wider">
                        {n.date} · {n.readingTime}
                      </p>
                      <h3 className="display mt-4 text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                        {n.title}
                      </h3>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        {n.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex justify-end">
                      <div className="w-8 h-8 rounded-full border border-primary/20 group-hover:border-primary/50 flex items-center justify-center bg-neutral-900/60 text-primary transition-transform duration-300 group-hover:scale-110">
                        <span className="text-sm">→</span>
                      </div>
                    </div>
                  </Tilt>
                </ScrubIn>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
