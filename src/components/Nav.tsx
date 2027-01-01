import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "Artist" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#book", label: "Book" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3 backdrop-blur-xl" : "py-6"
        }`}
        style={{
          background: scrolled ? "color-mix(in oklab, var(--ink) 70%, transparent)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        }}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 lg:px-12">
          <a href="#top" className="group flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 transition group-hover:border-gold">
              <span className="font-display text-sm text-gold">I</span>
            </div>
            <div className="leading-none">
              <p className="font-display text-lg tracking-[0.18em]">INK STREET</p>
              <p className="text-[8px] tracking-[0.5em] text-gold/70">TATTOO STUDIO</p>
            </div>
          </a>

          <nav className="hidden items-center gap-10 md:flex">
            {LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-xs uppercase tracking-[0.25em] text-foreground/70 transition hover:text-foreground"
              >
                <span className="mr-2 text-gold/60">0{i + 1}</span>
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <a
            href="#book"
            className="group hidden items-center gap-3 rounded-full border border-gold/40 px-5 py-2.5 text-xs uppercase tracking-[0.25em] text-gold transition hover:bg-gold hover:text-ink md:inline-flex"
          >
            Book Session
            <span className="transition group-hover:translate-x-1">→</span>
          </a>

          <button
            aria-label="Menu"
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 items-center justify-center md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              <span className="h-px w-6 bg-gold" />
              <span className="h-px w-4 bg-gold" />
            </div>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-full flex-col p-8">
              <div className="flex justify-end">
                <button onClick={() => setOpen(false)} className="text-gold text-2xl">
                  ✕
                </button>
              </div>
              <nav className="my-auto flex flex-col gap-8">
                {LINKS.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="font-display text-5xl"
                  >
                    <span className="mr-3 text-sm align-top text-gold">0{i + 1}</span>
                    {l.label}
                  </motion.a>
                ))}
              </nav>
              <a
                href="#book"
                onClick={() => setOpen(false)}
                className="mt-auto inline-flex items-center justify-center rounded-full border border-gold px-6 py-4 text-xs uppercase tracking-[0.3em] text-gold"
              >
                Book Session
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
