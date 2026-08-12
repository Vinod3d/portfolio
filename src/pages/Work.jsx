import { Link } from "react-router";

import { projects } from "../data/portfolio";
import workHeader from "../assets/work-header.png";
import {
  Reveal,
  ScrubIn,
  SplitText,
  Tilt,
} from "../components/motion/primitives";

const Work = () => {
  return (
    <div className="mx-auto max-w-[86rem] px-6 pt-15 md:px-10">
      {/* Header section with text copy and graphic */}
      <div className="relative h-[300px] flex items-center">
        <div className="relative z-10 w-full lg:w-[60%] flex flex-col items-start text-left">
          <Reveal className="label-mono text-primary font-bold tracking-[0.25em] text-xs" as="p">
            CASE STUDIES
          </Reveal>
          <h1 className="display mt-6 max-w-2xl text-[8vw] leading-[0.95] font-medium sm:text-[6vw] lg:text-[3rem] xl:text-[3rem] tracking-tight">
            <span className="block">Four projects, and what</span>
            <span className="block mt-1">
              <span>actually </span>
              <span className="ember-text">changed.</span>
            </span>
          </h1>
          <div className="text-sm md:text-base text-muted-foreground mt-6 leading-relaxed max-w-lg">
            <p className="font-medium text-foreground/80">Real problems. Real users. Real impact.</p>
            <p className="mt-1">A look under the hood of four systems I built end-to-end.</p>
          </div>
        </div>

        <img
          src={workHeader}
          alt=""
          aria-hidden="true"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[60%]  object-contain object-right pointer-events-none select-none z-0 opacity-15 lg:opacity-85 mix-blend-screen"
        />
      </div>

      {/* Grid of project cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <ScrubIn key={p.slug} className="h-full">
            <Tilt className="h-full">
              <Link
                to={`/work/${p.slug}`}
                data-cursor="Open case study"
                className="group flex flex-col p-6 md:p-8 bg-[#0f0f0f]/80 border border-border/30 rounded-xl hover:border-border/60 hover:bg-[#111111]/90 transition-all duration-300 shadow-xl h-full min-h-[400px] md:min-h-[440px]"
              >
                {/* Card Top Row */}
                <div className="flex items-center justify-between border-b border-border/20 pb-4 w-full">
                  <div className="flex items-center gap-3">
                    <span className="label-mono text-primary font-bold text-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="label-mono text-muted-foreground/60 text-[10px] md:text-xs tracking-wider uppercase font-semibold">
                      {p.role}
                    </span>
                  </div>
                  <span className="label-mono text-muted-foreground/60 text-[10px] md:text-xs font-semibold">
                    {p.year}
                  </span>
                </div>

                {/* Card content split layout */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start h-full mt-6 flex-1">
                  {/* Left Column: Title, Description, Metrics, tags */}
                  <div className="sm:col-span-7 flex flex-col justify-between h-full min-h-[220px]">
                    <div className="space-y-3">
                      <h2 className="display text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                        {p.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {p.summary}
                      </p>
                    </div>

                    <div className="space-y-4 mt-6">
                      <p className="display text-sm font-bold text-primary">
                        {p.metric}
                      </p>
                      <ul className="flex flex-wrap gap-1.5">
                        {p.stack.map((s) => (
                          <li
                            key={s}
                            className="bg-neutral-900 border border-neutral-800/80 px-2.5 py-0.5 text-[10px] md:text-[11px] text-muted-foreground rounded"
                          >
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Globe/Device visual thumbnail & arrow */}
                  <div className="sm:col-span-5 flex flex-col justify-between items-end h-full min-h-[220px] sm:self-stretch">
                    {p.image ? (
                      <div className="w-full aspect-[1.1] rounded-xl overflow-hidden border border-border/30 bg-neutral-950 flex items-center justify-center shadow-inner relative group-hover:border-primary/20 transition-all duration-300">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-[90%] h-[90%] object-cover rounded-lg opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        />
                      </div>
                    ) : (
                      <div className="w-full aspect-[1.1] rounded-xl border border-border/20 bg-neutral-950" />
                    )}

                    <div className="w-full flex justify-end mt-auto pt-4">
                      <div className="w-8 h-8 rounded-full border border-primary/20 group-hover:border-primary/50 flex items-center justify-center bg-neutral-900/60 text-primary transition-all duration-300 group-hover:scale-110">
                        <span className="text-sm">→</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </Tilt>
          </ScrubIn>
        ))}
      </div>
    </div>
  );
}

export default Work;
