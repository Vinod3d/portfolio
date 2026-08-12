// import { createFileRoute, Link } from "@tanstack/react-router";

import portrait from "../assets/portrait.jpg";
import { experience } from "../data/portfolio";
import { Parallax, Reveal, SplitText } from "../components/motion/primitives";
import { Link } from "react-router";



const About = () => {
  return (
    <div className="mx-auto max-w-[86rem] px-6 pt-20 md:px-10 md:pt-28">
      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal as="p" className="label-mono">
            About
          </Reveal>
          <h1 className="display mt-6 text-5xl leading-[0.92] md:text-6xl">
            <SplitText text="I like the unglamorous middle of a project." />
          </h1>
          <Reveal
            stagger
            className="mt-10 space-y-6 text-lg leading-relaxed text-muted-foreground"
          >
            <p>
              I'm Vinod — a full-stack developer and AI engineer based in
              Bangalore, working remotely with teams in Europe and North
              America. I started in a product studio shipping eleven things a
              year, moved into payments infrastructure where a rounding error is
              a phone call, and now spend most of my time on applied AI systems.
            </p>
            <p>
              The pattern in my work is the same everywhere: make the system
              observable, make its failures cheap, then make it fast. Most of
              what looks like a model problem turns out to be a data-boundary
              problem wearing a costume.
            </p>
            <p>
              Outside of work I run long distances slowly, cook far too much,
              and keep a running notebook of things that broke in production and
              what they taught me.
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <div className="overflow-hidden border border-border">
            <Parallax speed={0.08} scale>
              <img
                src={portrait}
                alt="Portrait of Vinod Chandra"
                width={1024}
                height={1280}
                loading="lazy"
                className="w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
              />
            </Parallax>
          </div>
          <Reveal as="p" className="label-mono mt-4">
            Bangalore, 2026
          </Reveal>
        </div>
      </div>

      <section className="mt-24">
        <h2 className="label-mono">Experience</h2>
        <ul className="mt-8">
          {experience.map((e) => (
            <Reveal
              as="li"
              key={e.period}
              stagger
              className="grid gap-4 border-t border-border py-8 md:grid-cols-12"
            >
              <span className="label-mono md:col-span-3">{e.period}</span>
              <div className="md:col-span-4">
                <h3 className="display text-xl">{e.role}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.org}</p>
              </div>
              <p className="text-muted-foreground md:col-span-5">{e.detail}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <div className="rule-top mt-4 flex flex-wrap items-baseline justify-between gap-4 py-10">
        <p className="text-muted-foreground">
          Available for select projects from July.
        </p>
        <Link
          to="/contact"
          className="display border-b border-primary pb-1 text-sm"
        >
          Get in touch →
        </Link>
      </div>
    </div>
  );
}

export default About;