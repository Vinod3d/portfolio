import { Link, useLocation } from "react-router";
import { useState } from "react";

const nav = [
  { to: "/", label: "Index" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/notes", label: "Notes" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[86rem] items-center justify-between px-6 md:px-10">
        <Link to="/" className="display flex items-baseline gap-2 text-sm font-medium">
          <span className="h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-primary" />
          Vinod Chandra
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.slice(1).map((item) => {
            const isActive = location.pathname === item.to || (item.to === "/work" && location.pathname.startsWith("/work"));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`link-underline text-sm transition-colors hover:text-foreground ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="label-mono md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border md:hidden">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="display block border-b border-border/60 px-6 py-4 text-2xl"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}