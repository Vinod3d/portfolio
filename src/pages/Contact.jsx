import {
  Magnetic,
  Reveal,
  SplitText,
  Tilt,
} from "../components/motion/primitives";

const channels = [
  {
    label: "Email",
    value: "hello@vinodchandra.dev",
    href: "mailto:hello@vinodchandra.dev",
  },
  {
    label: "GitHub",
    value: "github.com/vinodchandra",
    href: "https://github.com",
  },
  { label: "LinkedIn", value: "in/vinodchandra", href: "https://linkedin.com" },
  {
    label: "Calendar",
    value: "30 minutes, no pitch",
    href: "mailto:hello@vinodchandra.dev",
  },
];

const Contact = () => {
  return (
    <div className="mx-auto max-w-[86rem] px-6 pt-20 md:px-10 md:pt-28">
      <Reveal as="p" className="label-mono">
        Contact
      </Reveal>
      <h1 className="display mt-6 max-w-4xl text-[12vw] leading-[0.88] sm:text-7xl md:text-8xl">
        <SplitText as="span" text="Tell me what's " />
        <SplitText
          as="span"
          className="ember-text"
          text="stuck."
          delay={0.15}
        />
      </h1>
      <Reveal
        as="p"
        delay={0.2}
        className="mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground"
      >
        The most useful first message is one paragraph: what you're building,
        what isn't working, and when it needs to be working by. I reply within
        two working days.
      </Reveal>

      <ul className="mt-16 grid gap-px border border-border bg-border sm:grid-cols-2">
        {channels.map((c) => (
          <li key={c.label} className="bg-background">
            <Tilt>
              <a
                href={c.href}
                data-cursor={c.label}
                className="group flex h-full flex-col justify-between gap-8 p-8 transition-colors hover:bg-surface md:p-10"
              >
                <span className="label-mono">{c.label}</span>
                <Magnetic strength={0.15}>
                  <span className="display text-2xl transition-colors group-hover:text-primary md:text-3xl">
                    {c.value}
                  </span>
                </Magnetic>
              </a>
            </Tilt>
          </li>
        ))}
      </ul>

      <p className="label-mono mt-10">
        Bangalore · UTC+5:30 · Remote, overlapping mornings CET
      </p>
    </div>
  );
}

export default Contact