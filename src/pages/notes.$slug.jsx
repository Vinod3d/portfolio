import { notes } from "../data/portfolio";
import { useParams, Link } from "react-router";
import { Reveal } from "../components/motion/primitives";

// Import note thumbnail images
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

function NoteNotFound() {
  return (
    <div className="mx-auto max-w-[86rem] px-6 py-32 md:px-10">
      <h1 className="display text-5xl text-foreground">Note not found</h1>
      <Link
        to="/notes"
        className="link-underline mt-6 inline-block text-muted-foreground"
      >
        Back to notes
      </Link>
    </div>
  );
}

const NoteDetail = () => {
  const { slug } = useParams();
  const note = notes.find((n) => n.slug === slug);

  if (!note) {
    return <NoteNotFound />;
  }

  const thumbnail = noteImages[note.slug];

  return (
    <article className="mx-auto max-w-[86rem] px-6 pt-20 md:px-10 md:pt-28 pb-20">
      <Link to="/notes" className="link-underline label-mono text-xs text-muted-foreground hover:text-primary">
        ← Notes
      </Link>

      <header className="mt-10 border-b border-border/30 pb-10">
        <Reveal as="div">
          <h1 className="display text-5xl leading-[0.92] md:text-7xl lg:text-8xl tracking-tight text-foreground">
            {note.title}
          </h1>
        </Reveal>
        
        <div className="mt-8 flex flex-wrap items-center gap-8">
          <div>
            <p className="label-mono text-[10px] text-muted-foreground/60 tracking-wider">DATE</p>
            <p className="mt-1.5 text-sm font-semibold uppercase text-foreground">{note.date}</p>
          </div>
          <div className="hidden sm:block w-[1px] h-6 bg-border/40" />
          <div>
            <p className="label-mono text-[10px] text-muted-foreground/60 tracking-wider">READ TIME</p>
            <p className="mt-1.5 text-sm font-semibold text-primary uppercase">{note.readingTime} read</p>
          </div>
        </div>
      </header>

      <div className="grid gap-12 py-12 md:grid-cols-12 md:py-16">
        {/* Left Side: Thumbnail Preview / Summary */}
        <div className="md:col-span-4 space-y-6">
          {thumbnail && (
            <Reveal as="div" className="w-full h-48 sm:h-64 md:h-48 rounded-2xl overflow-hidden border border-border/30 bg-neutral-900 shadow-md">
              <img
                src={thumbnail}
                alt={note.title}
                className="w-full h-full object-cover grayscale brightness-95"
              />
            </Reveal>
          )}
          <div className="bg-[#0f0f0f]/40 border border-border/30 rounded-2xl p-6">
            <span className="label-mono text-[10px] text-primary/80 tracking-widest font-semibold block uppercase">KEY TAKEAWAY</span>
            <p className="mt-3 text-xs md:text-sm text-muted-foreground/80 leading-relaxed italic">
              "{note.excerpt}"
            </p>
          </div>
        </div>

        {/* Right Side: Article Body Content */}
        <div className="md:col-span-8 space-y-8">
          {note.paragraphs ? (
            note.paragraphs.map((para, i) => (
              <Reveal key={i} as="p" className="text-base md:text-lg leading-relaxed text-muted-foreground/90">
                {para}
              </Reveal>
            ))
          ) : (
            <Reveal as="p" className="text-base md:text-lg leading-relaxed text-muted-foreground/90">
              {note.excerpt}
            </Reveal>
          )}
        </div>
      </div>

      {/* Footer / CTA Section */}
      <div className="rule-top flex flex-wrap items-baseline justify-between gap-4 py-10 mt-8">
        <p className="text-sm md:text-base text-muted-foreground">
          Have thoughts on this post, or facing a similar engineering challenge?
        </p>
        <Link
          to="/contact"
          className="display border-b border-primary hover:border-foreground pb-1 text-sm font-semibold text-primary hover:text-foreground transition-colors"
        >
          Let's discuss it →
        </Link>
      </div>
    </article>
  );
};

export default NoteDetail;
