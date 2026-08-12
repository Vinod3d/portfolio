import {
  Magnetic,
  Reveal,
  SplitText,
  Tilt,
} from "../components/motion/primitives";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import contactHero from "../assets/contact_hero.png";
import atlas from "../assets/atlas.png";

const channels = [
  {
    label: "EMAIL",
    value: "hello@vinodchandra.dev",
    description: "Drop a line anytime.",
    href: "mailto:hello@vinodchandra.dev",
    icon: FaEnvelope,
  },
  {
    label: "GITHUB",
    value: "github.com/vinodchandra",
    description: "Check out my code and projects.",
    href: "https://github.com/vinodchandra",
    icon: FaGithub,
  },
  {
    label: "LINKEDIN",
    value: "in/vinodchandra",
    description: "Let's connect and build.",
    href: "https://linkedin.com/in/vinodchandra",
    icon: FaLinkedinIn,
  },
  {
    label: "CALENDAR",
    value: "30 minutes, no pitch",
    description: "A focused chat about your goals.",
    href: "mailto:hello@vinodchandra.dev",
    icon: FaCalendarAlt,
  },
];

const Contact = () => {
  return (
    <div className="mx-auto max-w-[86rem] px-6 pt-20 md:px-10 md:pt-28 pb-20">
      <div className="grid gap-10 md:grid-cols-12 items-center">
        {/* Left Column: Heading and Description */}
        <div className="md:col-span-7">
          <Reveal as="p" className="label-mono text-primary font-bold tracking-[0.25em] text-xs">
            CONTACT
          </Reveal>
          <h1 className="display mt-6 max-w-xl text-5xl leading-[0.92] md:text-6xl tracking-tight">
            <span className="block">Tell me what's</span>
            <span className="block mt-1 ember-text">stuck.</span>
          </h1>
          {/* Subtle separator line */}
          <div className="w-16 h-[2px] bg-primary/45 mt-6" />
          <Reveal
            as="p"
            delay={0.2}
            className="mt-6 max-w-xl text-sm md:text-base leading-relaxed text-muted-foreground"
          >
            The most useful first message is one paragraph: what you're building,
            what isn't working, and when it needs to be working by.
            <br />
            I reply within two working days.
          </Reveal>
        </div>

        {/* Right Column: 3D Envelope Illustration */}
        <div className="md:col-span-5 flex justify-center py-6 md:py-0">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[350px] lg:h-[350px]">
            {/* Outer Orbit lines to match About page style */}
            <div className="absolute inset-[-10px] rounded-full border border-primary/10 animate-[spin_50s_linear_infinite]" />
            <div className="absolute inset-[-30px] rounded-full border border-primary/5 rotate-45 pointer-events-none" />
            
            <img
              src={contactHero}
              alt="Futuristic glowing envelope illustration"
              className="w-full h-full object-contain filter brightness-105"
            />
          </div>
        </div>
      </div>

      {/* Grid of Contact Cards */}
      <ul className="mt-16 grid gap-px border border-border/80 bg-border/50 rounded-2xl overflow-hidden sm:grid-cols-2">
        {channels.map((c) => {
          const Icon = c.icon;
          return (
            <li key={c.label} className="bg-background/100  hover:bg-neutral-900/40 transition-colors duration-300">
              <Tilt>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor={c.label}
                  className="group flex items-center gap-6 p-8 md:p-10"
                >
                  {/* Left: Icon container */}
                  <div className="w-14 h-14 rounded-2xl bg-neutral-950/80 border border-border/80 group-hover:border-primary/40 flex items-center justify-center shrink-0 shadow-inner transition-colors duration-300">
                    <Icon className="text-primary text-xl" />
                  </div>
                  
                  {/* Right: Text details */}
                  <div className="flex-1 min-w-0">
                    <span className="label-mono text-[10px] text-primary/80 tracking-widest font-semibold block uppercase">
                      {c.label}
                    </span>
                    <span className="display text-lg md:text-xl text-foreground font-bold block mt-1.5 transition-colors group-hover:text-primary leading-tight truncate">
                      {c.value}
                    </span>
                    <span className="text-xs text-muted-foreground/75 block mt-1 leading-normal">
                      {c.description}
                    </span>
                  </div>
                </a>
              </Tilt>
            </li>
          );
        })}
      </ul>

      {/* Status Bar */}
      <div className="relative overflow-hidden bg-gradient-to-r from-neutral-950 to-neutral-900/40 border border-border/30 rounded-xl p-5 md:p-6 flex items-center justify-between mt-8 shadow-lg">
        <div className="flex items-center gap-3 relative z-10">
          <FaMapMarkerAlt className="text-primary text-sm animate-pulse" />
          <span className="label-mono text-xs font-semibold tracking-wider text-muted-foreground">
            BANGALORE <span className="text-primary/60 px-1">•</span> UTC+5:30 <span className="text-primary/60 px-1">•</span> REMOTE, OVERLAPPING MORNINGS CET
          </span>
        </div>

        {/* Decorative dot matrix map on the right */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 md:w-1/4 opacity-25 md:opacity-40 mix-blend-screen pointer-events-none">
          <img
            src={atlas}
            alt="Dotted world map decorative graphic"
            className="w-full h-full object-cover object-right"
          />
          {/* Soft fade overlay to merge map seamlessly */}
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}

export default Contact;