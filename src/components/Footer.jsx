import { Link, useLocation } from "react-router";
import { useState } from "react";


const Footer = () => {
  return (
    <footer className="rule-top mt-32">
      <div className="mx-auto flex max-w-[86rem] flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="text-sm text-muted-foreground">
          Vinod Chandra — full-stack developer &amp; AI engineer. Bangalore, remote.
        </p>
        <div className="flex gap-6">
          <a
            href="mailto:hello@vinodchandra.dev"
            className="link-underline text-sm text-muted-foreground hover:text-foreground"
          >
            Email
          </a>
          <a
            href="https://github.com"
            className="link-underline text-sm text-muted-foreground hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            className="link-underline text-sm text-muted-foreground hover:text-foreground"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer