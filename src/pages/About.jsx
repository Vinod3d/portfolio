import aboutHeroBg from "../assets/about_hero_bg.png";
import { experience } from "../data/portfolio";
import { Parallax, Reveal, SplitText } from "../components/motion/primitives";
import { Link } from "react-router";
import { FaCode, FaCube, FaGlobe, FaTerminal, FaLayerGroup, FaUniversity } from "react-icons/fa";

const About = () => {
  return (
    <div className="mx-auto max-w-[86rem] px-6 pt-20 md:px-10 md:pt-28 pb-20">
      <div className="grid gap-14 md:grid-cols-12 items-stretch">
        {/* Left Column: Text copy & Stats */}
        <div className="md:col-span-7">
          <Reveal as="p" className="label-mono text-primary font-bold tracking-[0.25em] text-xs">
            ABOUT
          </Reveal>
          <h1 className="display mt-6 text-5xl leading-[0.92] md:text-6xl tracking-tight">
            <span className="block">I like the unglamorous</span>
            <span className="block mt-1">
              <span>middle of a </span>
              <span className="ember-text">project.</span>
            </span>
          </h1>
          
          <Reveal
            stagger
            className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground max-w-xl"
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

          {/* Stats Grid */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-4 gap-4 w-full">
            <div className="bg-[#0f0f0f]/60 border border-border/30 rounded-xl p-4 flex items-center gap-3 shadow-sm hover:border-border/55 transition-colors">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <FaCode className="text-primary text-sm" />
              </div>
              <div>
                <div className="display text-base font-bold text-foreground leading-none">7+</div>
                <div className="text-[9px] text-muted-foreground/60 uppercase tracking-wider font-semibold mt-1 leading-tight">Years building systems</div>
              </div>
            </div>

            <div className="bg-[#0f0f0f]/60 border border-border/30 rounded-xl p-4 flex items-center gap-3 shadow-sm hover:border-border/55 transition-colors">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <FaCube className="text-primary text-sm" />
              </div>
              <div>
                <div className="display text-base font-bold text-foreground leading-none">15+</div>
                <div className="text-[9px] text-muted-foreground/60 uppercase tracking-wider font-semibold mt-1 leading-tight">Products shipped</div>
              </div>
            </div>

            <div className="bg-[#0f0f0f]/60 border border-border/30 rounded-xl p-4 flex items-center gap-3 shadow-sm hover:border-border/55 transition-colors">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <FaGlobe className="text-primary text-sm" />
              </div>
              <div>
                <div className="display text-base font-bold text-foreground leading-none">2</div>
                <div className="text-[9px] text-muted-foreground/60 uppercase tracking-wider font-semibold mt-1 leading-tight">Continents collaborated</div>
              </div>
            </div>

            <div className="bg-[#0f0f0f]/60 border border-border/30 rounded-xl p-4 flex items-center gap-3 shadow-sm hover:border-border/55 transition-colors">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <FaTerminal className="text-primary text-sm" />
              </div>
              <div>
                <div className="display text-base font-bold text-foreground leading-none">∞</div>
                <div className="text-[9px] text-muted-foreground/60 uppercase tracking-wider font-semibold mt-1 leading-tight">Curiosity level</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Image Background Frame */}
        <div className="md:col-span-5 relative w-full min-h-[350px] md:min-h-full rounded-2xl overflow-hidden border border-border/30 bg-[#070707] flex items-end shadow-[0_0_50px_rgba(255,107,0,0.05)]">
          {/* Background image container */}
          <div className="absolute inset-0 z-0">
            <Parallax speed={0.02} className="h-full w-full">
              <img
                src={aboutHeroBg}
                alt="Portrait of Vinod Chandra with orbital pathways"
                className="w-full h-full object-cover object-center grayscale brightness-90 hover:grayscale-0 transition-all duration-700 pointer-events-none"
              />
            </Parallax>
            {/* Subtle dark overlays to blend the image seamlessly */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/20 via-transparent to-transparent opacity-40" />
          </div>

          {/* Bottom Glowing Line matching screenshot */}
          <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_15px_rgba(255,107,0,0.8)] z-10" />
        </div>
      </div>

      {/* Experience Section with Timeline Grid */}
      <section className="mt-24">
        <h2 className="label-mono text-primary font-bold tracking-[0.25em] text-xs">EXPERIENCE</h2>
        
        <div className="relative mt-8 space-y-6">
          {/* Vertical Timeline Line */}
          <div className="hidden md:block absolute left-[20.8%] top-6 bottom-6 w-[1px] bg-primary/20" />
          
          {experience.map((e, i) => {
            // Icon mapping
            let Icon = FaLayerGroup;
            if (i === 1) Icon = FaUniversity;
            else if (i === 2) Icon = FaCode;
            
            return (
              <Reveal
                key={e.period}
                as="div"
                className="relative grid grid-cols-1 md:grid-cols-12 gap-4 items-center group py-1"
              >
                {/* Period (Left) */}
                <div className="md:col-span-2 text-left md:text-right label-mono text-primary font-bold tracking-wider text-xs md:text-sm">
                  {e.period}
                </div>

                {/* Timeline Dot (Middle) */}
                <div className="hidden md:flex md:col-span-1 justify-center relative h-full items-center">
                  <span className="w-3.5 h-3.5 rounded-full bg-neutral-950 border-2 border-primary flex items-center justify-center z-10 shadow-[0_0_8px_rgba(255,107,0,0.4)] transition-transform duration-300 group-hover:scale-125">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </span>
                </div>
                
                {/* Experience Card (Right) */}
                <div className="md:col-span-9 bg-[#0f0f0f]/80 border border-border/30 hover:border-border/60 hover:bg-[#111111]/90 rounded-xl p-5 md:p-6 transition-all duration-300 shadow-md flex flex-col sm:flex-row sm:items-center gap-6 relative">
                  {/* Mobile Timeline Dot (responsive backup) */}
                  <span className="md:hidden absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-neutral-950 border-2 border-primary flex items-center justify-center z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </span>
                  
                  <div className="flex items-center gap-4 sm:w-[40%] shrink-0 pl-6 md:pl-0">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <Icon className="text-primary text-sm" />
                    </div>
                    <div>
                      <h3 className="display text-sm md:text-base font-bold text-foreground">{e.role}</h3>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{e.org}</p>
                    </div>
                  </div>
                  
                  <p className="text-xs md:text-sm leading-relaxed text-muted-foreground flex-1 pl-6 md:pl-0 border-l border-border/10 sm:border-l-0">
                    {e.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CTA Box */}
      <div className="relative overflow-hidden bg-gradient-to-r from-neutral-950 to-neutral-900/40 border border-border/30 rounded-xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mt-16 shadow-lg">
        {/* Subtle decorative glow in background */}
        <div className="absolute right-0 bottom-0 w-32 h-32 bg-primary/5 blur-3xl pointer-events-none rounded-full" />
        
        <p className="text-muted-foreground text-sm font-medium">
          Available for select projects from July.
        </p>
        
        <Link
          to="/contact"
          className="border border-primary/40 hover:border-primary text-primary hover:text-foreground font-medium text-sm rounded-md px-5 py-2.5 bg-neutral-950/40 hover:bg-neutral-900 transition-all flex items-center gap-2 w-fit shrink-0 shadow-sm"
        >
          Get in touch <span className="text-base">→</span>
        </Link>
      </div>
    </div>
  );
}

export default About;