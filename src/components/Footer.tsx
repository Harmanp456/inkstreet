import { Instagram, Mail } from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/iartistabhi_ink_street_tattoos/?hl=en-in";
const STUDIO_EMAIL = "sainiabhi0035@gmail.com";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-20 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <p className="font-display text-[clamp(4rem,16vw,16rem)] leading-none tracking-tight text-foreground/5">
            INK STREET
          </p>
        </div>

        <div className="mt-16 grid gap-12 border-t border-border pt-12 md:grid-cols-4">
          <div>
            <p className="font-display text-2xl tracking-[0.18em]">INK STREET</p>
            <p className="mt-1 text-[8px] tracking-[0.5em] text-gold/70">TATTOO STUDIO</p>
            <p className="mt-6 max-w-xs text-xs leading-relaxed text-foreground/50">
              A private tattoo studio in Baddi, Himachal Pradesh. By appointment only.
            </p>
          </div>
          <FooterCol title="Navigate" links={["Work", "Artist", "Services", "Process", "Book"]} />
          <FooterCol title="Studio" links={["Studio", "Aftercare", "Press", "Gift Cards"]} />
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-gold">Follow</p>
            <div className="flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition hover:border-gold hover:text-gold"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 space-y-2 text-xs text-foreground/60">
              <p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-gold"
                >
                  @iartistabhi_ink_street_tattoos
                </a>
              </p>
              <p>
                <a href={`mailto:${STUDIO_EMAIL}`} className="transition hover:text-gold">
                  {STUDIO_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-[10px] uppercase tracking-[0.3em] text-foreground/40 md:flex-row">
          <p>© 2026 Ink Street Studio · All rights reserved</p>
          <p>Crafted in Baddi, Himachal Pradesh</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-gold">{title}</p>
      <ul className="space-y-3 text-sm">
        {links.map((l) => (
          <li key={l}>
            <a
              href="#"
              className="group inline-flex items-center gap-2 text-foreground/70 transition hover:text-gold"
            >
              <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-4" />
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
