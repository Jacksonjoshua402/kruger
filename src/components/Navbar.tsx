import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-steel-950/95 shadow-lg shadow-black/40 backdrop-blur"
          : "bg-gradient-to-b from-black/70 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center bg-flame-500 font-display text-xl font-bold text-steel-950 [clip-path:polygon(0_0,100%_0,100%_75%,75%_100%,0_100%)]">
            K
          </div>
          <div className="leading-tight">
            <p className="font-display text-lg font-semibold uppercase tracking-wider text-white">
              Krugers
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-flame-500">
              Metal Fabrication
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium uppercase tracking-wide text-steel-300 transition hover:text-flame-500"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+260955332000"
            className="bg-flame-500 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-steel-950 transition hover:bg-flame-400"
          >
            +260 955 332 000
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`h-0.5 w-6 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-6 bg-white transition ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-6 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="border-t border-steel-800 bg-steel-950/98 px-6 py-4 lg:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-steel-800/60 py-3 text-sm font-medium uppercase tracking-wide text-steel-300 last:border-0 hover:text-flame-500"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+260955332000"
            className="mt-4 block bg-flame-500 px-5 py-3 text-center text-sm font-bold uppercase tracking-wide text-steel-950"
          >
            Call: +260 955 332 000
          </a>
        </nav>
      )}
    </header>
  );
}
