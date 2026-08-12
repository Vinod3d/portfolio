
import Logo from "../assets/logo.png"


const Footer = () => {
  return (
    <footer className="rule-top mt-32 border-t border-border/40">
      <div className="mx-auto flex max-w-[86rem] flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex items-center gap-4">
          <div className="display text-2xl font-black tracking-tighter leading-none">
            <img src={Logo} width={40} height={40} className="object-contain" alt="logo" />
          </div>
          <div className="text-sm text-muted-foreground leading-relaxed">
            <span className="font-medium text-foreground/90">Vinod Chandra</span> — full-stack developer &amp; AI engineer.
            <div className="text-xs text-muted-foreground/60">Bangalore, remote.</div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="mailto:hello@vinodchandra.dev"
            className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Email
          </a>
          <a
            href="https://github.com"
            className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        </div>
      </div>
    </footer>
  );
}

export default Footer