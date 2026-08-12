import { Link } from "react-router";
import { useEffect, useRef, useState } from "react";

import texture from "../assets/texture-ember.jpg";
import heroImg from "../assets/hero.png";
import { notes, projects } from "../data/portfolio";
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
  FaPython,
  FaDatabase,
  FaRobot,
  FaChartLine,
  FaSlidersH,
  FaRust,
  FaCode,
  FaLayerGroup,
  FaArrowLeft,
  FaArrowRight,
  FaNodeJs,
  FaCss3Alt,
  FaDocker,
} from "react-icons/fa";
import {
  SiTypescript,
  SiPostgresql,
  SiCloudflare,
  SiRedis,
  SiApachekafka,
  SiReactquery,
  SiTailwindcss,
  SiFastapi
} from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";


// Import illustration assets
import langImg from "../assets/north_signal.png";
import sysImg from "../assets/ledgerline.png";
import aiImg from "../assets/quiet_agents.png";
import frontImg from "../assets/atlas.png";
import backendImg from "../assets/backend_illustration.png";

const skillCategories = [
  {
    id: "01",
    label: "Languages",
    description: "Core languages I use to build robust and high-performance applications.",
    image: langImg,
    items: [
      { name: "TypeScript", icon: SiTypescript, color: "text-[#3178c6]" },
      { name: "Python", icon: FaPython, color: "text-[#3776ab]" },
      { name: "Rust", icon: FaRust, color: "text-[#dea584]" },
      { name: "SQL", icon: FaDatabase, color: "text-primary" },
    ]
  },
  {
    id: "02",
    label: "Systems",
    description: "Databases, queues and infra tools that power distributed systems.",
    image: sysImg,
    items: [
      { name: "Postgres", icon: SiPostgresql, color: "text-[#4169e1]" },
      { name: "Kafka", icon: SiApachekafka, color: "text-[#ffffff]" },
      { name: "Redis", icon: SiRedis, color: "text-[#d82c20]" },
      { name: "Cloudflare", icon: SiCloudflare, color: "text-[#f38020]" },
    ]
  },
  {
    id: "03",
    label: "AI",
    description: "Building AI systems that retrieve, evaluate, reason and improve.",
    image: aiImg,
    items: [
      { name: "RAG", icon: FaCode, color: "text-primary" },
      { name: "Evals", icon: FaChartLine, color: "text-primary" },
      { name: "Agent runtimes", icon: FaRobot, color: "text-primary" },
      { name: "Fine-tuning", icon: FaSlidersH, color: "text-primary" },
    ]
  },
  {
    id: "04",
    label: "Frontend",
    description: "Building fast, accessible and beautiful interfaces.",
    image: frontImg,
    items: [
      { name: "React", icon: FaReact, color: "text-[#61dafb]" },
      { name: "TanStack", icon: SiReactquery, color: "text-[#ff4154]" },
      { name: "Tailwind", icon: SiTailwindcss, color: "text-[#38bdf8]" },
      { name: "Design systems", icon: FaLayerGroup, color: "text-primary" },
    ]
  },
  {
    id: "05",
    label: "Backend",
    description: "Designing efficient server architectures, databases and APIs.",
    image: backendImg,
    items: [
      { name: "Node.js", icon: FaNodeJs, color: "text-[#68a063]" },
      { name: "FastAPI", icon: SiFastapi, color: "text-[#009688]" },
      { name: "Docker", icon: FaDocker, color: "text-[#2496ed]" },
      { name: "REST/GraphQL", icon: FaCode, color: "text-primary" },
    ]
  }
];

export default function Index() {
  const heroRef = useRef(null);
  const listRef = useRef(null);
  
  const skillContainerRef = useRef(null);
  const skillScrollRef = useRef(null);
  const skillTriggerInstance = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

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

  // Horizontal scroll animation for Skills & Technologies using GSAP
  useEffect(() => {
    const container = skillContainerRef.current;
    const scrollSection = skillScrollRef.current;
    if (!container || !scrollSection || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Calculate dynamic scroll distance to handle resizing and lazy rendering correctly
      const getScrollAmount = () => {
        const amount = scrollSection.scrollWidth - window.innerWidth;
        return amount > 0 ? amount : 0;
      };

      const tl = gsap.to(scrollSection, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${getScrollAmount() + 450}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            setScrollProgress(progress);
            // Calculate active index dynamically based on number of categories
            const activeIndex = Math.min(
              Math.floor(progress * skillCategories.length),
              skillCategories.length - 1
            );
            setActiveSlide(activeIndex);
          }
        }
      });

      skillTriggerInstance.current = tl.scrollTrigger;
    }, container);

    return () => ctx.revert();
  }, []);

  const scrollPrev = () => {
    if (!skillTriggerInstance.current) return;
    const progress = Math.max(0, (activeSlide - 1) / (skillCategories.length - 1));
    const scrollPos = skillTriggerInstance.current.start + (skillTriggerInstance.current.end - skillTriggerInstance.current.start) * progress;
    window.scrollTo({
      top: scrollPos,
      behavior: "smooth"
    });
  };

  const scrollNext = () => {
    if (!skillTriggerInstance.current) return;
    const progress = Math.min(1, (activeSlide + 1) / (skillCategories.length - 1));
    const scrollPos = skillTriggerInstance.current.start + (skillTriggerInstance.current.end - skillTriggerInstance.current.start) * progress;
    window.scrollTo({
      top: scrollPos,
      behavior: "smooth"
    });
  };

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
          className="relative mx-auto max-w-[86rem] px-6 pt-24 pb-20 md:px-10 md:pt-20 md:pb-24"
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

      {/* Skills & Technologies horizontal scroll section */}
      <section ref={skillContainerRef} className="relative z-30 w-full h-screen bg-[#070707] py-16 flex flex-col justify-between overflow-hidden">
        {/* Decorative background gradients */}
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-primary/5 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute left-0 top-1/4 w-96 h-96 bg-primary/3 blur-3xl pointer-events-none rounded-full" />

        {/* Header */}
        <div className="w-full px-6 md:px-10 max-w-[86rem] mx-auto flex justify-between items-start relative z-20">
          <div>
            <p className="label-mono text-primary font-bold tracking-[0.25em] text-xs">
              WHAT I WORK WITH
            </p>
            <h2 className="display mt-4 text-4xl md:text-5xl font-bold tracking-tight">
              Skills & <span className="ember-text">Technologies</span>
            </h2>
            <p className="mt-4 text-sm md:text-base text-muted-foreground/80 max-w-xl">
              A curated set of tools, frameworks, and systems that I use to build reliable, scalable and intelligent products.
            </p>
          </div>
          
          {/* Right Header: Indicators & Scroll explorer */}
          <div className="flex flex-col items-end gap-6">
            {/* Slide numbers */}
            <div className="flex items-center gap-4 text-xs font-semibold label-mono">
              {skillCategories.map((cat, idx) => (
                <span
                  key={cat.id}
                  className={`transition-all duration-300 ${
                    idx === activeSlide ? "text-primary border-b border-primary pb-0.5" : "text-muted-foreground/40"
                  }`}
                >
                  {cat.id}
                </span>
              ))}
            </div>
            
            {/* Mouse scroll wheel */}
            <div className="flex items-center gap-3">
              <div className="w-[18px] h-[30px] rounded-full border border-primary/40 flex justify-center pt-1.5 shrink-0">
                <span className="w-[3px] h-[6px] rounded-full bg-primary animate-bounce" />
              </div>
              <span className="text-[10px] label-mono text-muted-foreground/60 tracking-wider">
                Scroll to explore
              </span>
            </div>
          </div>
        </div>

        {/* Viewport for horizontal cards */}
        <div className="w-full overflow-hidden my-8 md:my-12 relative flex-1 flex items-center z-10">
          <div
            ref={skillScrollRef}
            className="flex gap-6 md:gap-8 px-6 md:px-10 w-fit select-none"
          >
            {skillCategories.map((cat, idx) => (
              <div
                key={cat.id}
                className={`w-[290px] sm:w-[420px] lg:w-[480px] xl:w-[520px] h-[380px] md:h-[430px] flex-shrink-0 rounded-2xl border p-6 md:p-8 flex justify-between relative overflow-hidden transition-all duration-500 bg-[#0c0c0c]/80 backdrop-blur-sm ${
                  idx === activeSlide
                    ? "border-primary/50 shadow-[0_0_40px_rgba(255,107,0,0.06)]"
                    : "border-border/30"
                }`}
              >
                {/* Left inside card: text and list */}
                <div className="flex flex-col justify-between h-full w-[55%] relative z-10">
                  <div>
                    <span className="label-mono text-primary text-xs font-bold block">{cat.id}</span>
                    <h3 className="display text-2xl md:text-3xl font-bold text-foreground mt-2">{cat.label}</h3>
                    <p className="text-xs text-muted-foreground/75 leading-relaxed mt-3">{cat.description}</p>
                  </div>
                  
                  {/* Items list with colorful icons */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 mt-6">
                    {cat.items.map((item) => {
                      const IconComp = item.icon;
                      return (
                        <li key={item.name} className="flex items-center gap-2.5 text-xs md:text-sm text-foreground/80 hover:text-foreground transition-colors">
                          <IconComp className={`text-base ${item.color} shrink-0`} />
                          <span className="font-medium truncate">{item.name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                
                {/* Right inside card: 3D illustration */}
                <div className="w-[40%] h-full flex items-center justify-center relative">
                  {/* Orbit circle in background */}
                  <div className="absolute inset-2 rounded-full border border-primary/5 animate-[spin_40s_linear_infinite] pointer-events-none" />
                  
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className={`w-full h-full object-contain filter transition-all duration-700 ${
                      idx === activeSlide ? "brightness-110 scale-105" : "brightness-75 opacity-75"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer info: progress track & navigation */}
        <div className="w-full px-6 md:px-10 max-w-[86rem] mx-auto flex flex-col gap-6 relative z-20">
          {/* Progress Timeline Track */}
          <div className="w-full h-[2px] bg-neutral-900 relative rounded-full">
            {/* Filled segment */}
            <div
              className="absolute left-0 top-0 h-full bg-primary rounded-full transition-all duration-100 ease-out"
              style={{ width: `${scrollProgress * 100}%` }}
            />
            {/* Dot markers along track */}
            {skillCategories.map((cat, idx) => (
              <span
                key={cat.id}
                className={`absolute w-2 h-2 rounded-full -top-[3px] -ml-1 transition-all duration-300 ${
                  idx / (skillCategories.length - 1) <= scrollProgress ? "bg-primary shadow-[0_0_8px_var(--color-primary)]" : "bg-neutral-800"
                }`}
                style={{ left: `${(idx / (skillCategories.length - 1)) * 100}%` }}
              />
            ))}
          </div>

          {/* Navigation row */}
          <div className="flex items-center justify-between w-full">
            {/* Buttons */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => scrollPrev()}
                className="w-10 h-10 rounded-full border border-primary/20 hover:border-primary text-primary hover:bg-primary/5 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous category"
              >
                <FaArrowLeft className="text-xs" />
              </button>
              <button
                onClick={() => scrollNext()}
                className="w-10 h-10 rounded-full border border-primary/20 hover:border-primary text-primary hover:bg-primary/5 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next category"
              >
                <FaArrowRight className="text-xs" />
              </button>
              
              <span className="text-[10px] label-mono text-muted-foreground/60 tracking-wider">
                Scroll horizontally to explore all categories
              </span>
            </div>
            
            {/* Dynamic page number indicator */}
            <span className="text-[10px] label-mono text-muted-foreground/50">
              0{activeSlide + 1} / 0{skillCategories.length}
            </span>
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
