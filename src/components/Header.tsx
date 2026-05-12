import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.jpeg";
import { Arrow } from "./Arrow";

const NAV = [
  { label: "What We Do", href: "#what" },
  { label: "Industries", href: "#industries" },
  { label: "Global Reach", href: "#global" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dark = scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        dark
          ? "bg-white/95 backdrop-blur-md border-b border-border text-charcoal"
          : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12 flex items-center justify-between h-20 lg:h-24">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Manacles Solutions"
            className="h-11 w-11 object-contain rounded-sm bg-white/95 p-0.5 shadow-sm"
          />
          <span className="font-display font-semibold tracking-tight text-[15px] hidden sm:block">
            MANACLES <span className="opacity-60">SOLUTIONS</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[13px] tracking-wide relative group py-2"
            >
              {n.label}
              <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-current transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden lg:inline-flex link-arrow text-[13px]"
        >
          Get in Touch <Arrow />
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <span className={`block h-px w-6 bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-px w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block h-px w-6 bg-current transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white text-charcoal border-t border-border">
          <div className="px-6 py-8 flex flex-col gap-6">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-lg">
                {n.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="link-arrow">
              Get in Touch <Arrow />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
