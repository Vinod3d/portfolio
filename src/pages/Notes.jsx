import { notes } from "../data/portfolio";
import { Reveal, SplitText } from "../components/motion/primitives";

const Notes = () => {
  return (
    <div className="mx-auto max-w-[86rem] px-6 pt-20 md:px-10 md:pt-28">
      <Reveal as="p" className="label-mono">
        Writing
      </Reveal>
      <h1 className="display mt-6 max-w-2xl text-5xl leading-[0.92] md:text-6xl">
        <SplitText text="Notes from things that broke." />
      </h1>

      <ul className="mt-16">
        {notes.map((n) => (
          <li key={n.slug} className="border-t border-border last:border-b">
            <Reveal
              as="article"
              stagger
              className="grid gap-4 py-10 md:grid-cols-12"
            >
              <div className="label-mono md:col-span-3">
                {n.date}
                <span className="block normal-case tracking-normal">
                  {n.readingTime} read
                </span>
              </div>
              <div className="md:col-span-9">
                <h2 className="display text-3xl leading-tight md:text-4xl">
                  {n.title}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  {n.excerpt}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Notes

