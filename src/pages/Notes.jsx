import { notes } from "../data/portfolio";
import { Reveal } from "../components/motion/primitives";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa";
import notesHero from "../assets/notes_hero.png";

// Import note thumbnail images from assets to represent note categories
import evalImg from "../assets/north_signal.png";
import infraImg from "../assets/ledgerline.png";
import agentsImg from "../assets/quiet_agents.png";
import codebaseImg from "../assets/atlas.png";

const noteImages = {
  "evals-before-prompts": evalImg,
  "boring-infrastructure": infraImg,
  "agents-need-budgets": agentsImg,
  "reading-a-codebase": codebaseImg,
};

const Notes = () => {
  return (
    <div className="mx-auto max-w-[86rem] px-6 pt-20 md:px-10 md:pt-28 pb-20">
      <div className="grid gap-10 md:grid-cols-12 items-center">
        {/* Left Column: Heading and Description */}
        <div className="md:col-span-7">
          <Reveal as="p" className="label-mono text-primary font-bold tracking-[0.25em] text-xs">
            WRITING
          </Reveal>
          <h1 className="display mt-6 max-w-xl text-5xl leading-[0.92] md:text-6xl tracking-tight">
            <span className="block">Notes from things</span>
            <span className="block mt-1 ember-text">that broke.</span>
          </h1>
          {/* Subtle separator line */}
          <div className="w-16 h-[2px] bg-primary/45 mt-6" />
          <Reveal
            as="p"
            delay={0.2}
            className="mt-6 max-w-xl text-sm md:text-base leading-relaxed text-muted-foreground"
          >
            Thoughts on engineering, systems, and the edge cases that teach us the most.
          </Reveal>
        </div>

        {/* Right Column: 3D Notebook Illustration */}
        <div className="md:col-span-5 flex justify-center py-6 md:py-0">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[350px] lg:h-[350px]">
            {/* Outer Orbit lines */}
            <div className="absolute inset-[-10px] rounded-full border border-primary/10 animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-[-30px] rounded-full border border-primary/5 rotate-45 pointer-events-none" />
            
            <img
              src={notesHero}
              alt="Futuristic glowing notebook illustration"
              className="w-full h-full object-contain filter brightness-105"
            />
          </div>
        </div>
      </div>

      {/* Timeline List of Notes */}
      <div className="relative mt-20 pl-8 md:pl-12">
        {/* Vertical Timeline Line */}
        <div className="absolute left-[15px] md:left-[23px] top-4 bottom-4 w-[1px] bg-primary/20" />

        <ul className="space-y-6">
          {notes.map((n) => {
            const thumbnail = noteImages[n.slug];
            return (
              <li key={n.slug} className="relative group">
                {/* Timeline Dot */}
                <span className="absolute left-[-24px] md:left-[-32px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-neutral-950 border-2 border-primary flex items-center justify-center z-10 shadow-[0_0_8px_rgba(255,107,0,0.4)] transition-transform duration-300 group-hover:scale-125">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                </span>

                <Reveal as="div">
                  <Link
                    to={`/notes/${n.slug}`}
                    className="flex flex-col md:flex-row md:items-center gap-6 bg-[#0f0f0f]/60 hover:bg-[#111111]/90 border border-border/30 hover:border-border/60 rounded-2xl p-5 md:p-6 transition-all duration-300 shadow-md group/card"
                  >
                    {/* Left: Thumbnail Preview */}
                    {thumbnail && (
                      <div className="w-full md:w-36 h-24 rounded-xl overflow-hidden border border-border/30 shrink-0 bg-neutral-900 relative">
                        <img
                          src={thumbnail}
                          alt={n.title}
                          className="w-full h-full object-cover  brightness-90 group-hover/card:grayscale-0 group-hover/card:scale-105 transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 to-transparent pointer-events-none" />
                      </div>
                    )}

                    {/* Middle Left: Date and Reading Time */}
                    <div className="flex flex-col justify-center shrink-0 min-w-[100px]">
                      <span className="label-mono text-[10px] text-primary font-bold tracking-widest block uppercase">
                        {n.date}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-medium mt-1 uppercase tracking-wider block">
                        {n.readingTime} read
                      </span>
                    </div>

                    {/* Middle Right: Title and Excerpt */}
                    <div className="flex-1 min-w-0">
                      <h2 className="display text-lg md:text-xl font-bold text-foreground transition-colors group-hover/card:text-primary leading-snug">
                        {n.title}
                      </h2>
                      <p className="text-xs md:text-sm text-muted-foreground/75 mt-2 leading-relaxed max-w-3xl">
                        {n.excerpt}
                      </p>
                    </div>

                    {/* Right: Circular Arrow Button */}
                    <div className="w-10 h-10 rounded-full border border-border/40 group-hover/card:border-primary/60 group-hover/card:bg-primary/5 flex items-center justify-center shrink-0 transition-all duration-300 self-end md:self-auto">
                      <FaArrowRight className="text-muted-foreground group-hover/card:text-primary text-xs transition-transform duration-300 group-hover/card:translate-x-0.5" />
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Notes;
