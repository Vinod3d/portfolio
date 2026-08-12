import { Link } from "react-router";

import { projects } from "../data/portfolio";
import {
  Reveal,
  ScrubIn,
  SplitText,
  Tilt,
} from "../components/motion/primitives";



const Work = () => {
  return (
    <div className="mx-auto max-w-[86rem] px-6 pt-20 md:px-10 md:pt-28">
      <Reveal className="label-mono" as="p">
        Case studies
      </Reveal>
      <h1 className="display mt-6 max-w-3xl text-5xl leading-[0.9] md:text-7xl">
        <SplitText text="Four projects, and what actually changed." />
      </h1>

      <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-2">
        {projects.map((p) => (
          <ScrubIn key={p.slug} className="bg-background">
            <Tilt className="h-full">
              <Link
                to={`/work/${p.slug}`}
                data-cursor="Open case study"
                className="group flex h-full flex-col p-8 transition-colors hover:bg-surface md:p-10"
              >
                <div className="flex items-baseline justify-between">
                  <span className="label-mono">{p.role}</span>
                  <span className="label-mono">{p.year}</span>
                </div>
                <h2 className="display mt-6 text-4xl transition-colors group-hover:text-primary">
                  {p.title}
                </h2>
                <p className="mt-4 text-muted-foreground">{p.summary}</p>
                <p className="display mt-8 text-sm text-primary">{p.metric}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="border border-border px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </Link>
            </Tilt>
          </ScrubIn>
        ))}
      </div>
    </div>
  );
}

export default Work
