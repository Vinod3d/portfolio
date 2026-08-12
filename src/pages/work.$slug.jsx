import { projects } from "../data/portfolio";
import { useParams, Link } from "react-router";


function ProjectNotFound() {
  return (
    <div className="mx-auto max-w-[86rem] px-6 py-32 md:px-10">
      <h1 className="display text-5xl">No such project</h1>
      <Link
        to="/work"
        className="link-underline mt-6 inline-block text-muted-foreground"
      >
        Back to work
      </Link>
    </div>
  );
}

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <ProjectNotFound />;
  }

  return (
    <article className="mx-auto max-w-[86rem] px-6 pt-20 md:px-10 md:pt-28">
      <Link to="/work" className="link-underline label-mono">
        ← Work
      </Link>

      <header className="mt-10 border-b border-border pb-12">
        <h1 className="display text-6xl leading-[0.9] md:text-8xl">
          {project.title}
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-4">
          <div>
            <p className="label-mono">Year</p>
            <p className="mt-2">{project.year}</p>
          </div>
          <div>
            <p className="label-mono">Role</p>
            <p className="mt-2">{project.role}</p>
          </div>
          <div>
            <p className="label-mono">Result</p>
            <p className="mt-2 text-primary">{project.metric}</p>
          </div>
          <div>
            <p className="label-mono">Stack</p>
            <p className="mt-2 text-muted-foreground">
              {project.stack.join(", ")}
            </p>
          </div>
        </div>
      </header>

      <div className="grid gap-16 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="label-mono">The situation</h2>
        </div>
        <p className="text-xl leading-relaxed md:col-span-8">
          {project.context}
        </p>

        <div className="md:col-span-4">
          <h2 className="label-mono">What I did</h2>
        </div>
        <ol className="md:col-span-8">
          {project.approach.map((step, i) => (
            <li
              key={i}
              className="flex gap-6 border-t border-border py-6 first:border-t-0 first:pt-0"
            >
              <span className="label-mono pt-1.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {step}
              </p>
            </li>
          ))}
        </ol>

        <div className="md:col-span-4">
          <h2 className="label-mono">Outcome</h2>
        </div>
        <p className="display text-3xl leading-snug md:col-span-8 md:text-4xl">
          {project.outcome}
        </p>
      </div>

      <div className="rule-top flex flex-wrap items-baseline justify-between gap-4 py-10">
        <p className="text-muted-foreground">
          Something similar on your plate?
        </p>
        <Link
          to="/contact"
          className="display border-b border-primary pb-1 text-sm"
        >
          Start a conversation →
        </Link>
      </div>
    </article>
  );
}

export default ProjectDetail;

