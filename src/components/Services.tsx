import { motion } from "framer-motion";

const SERVICES = [
  {
    n: "01",
    t: "Custom Tattoos",
    d: "Concepts built around your story, drawn from scratch over multiple consultations.",
  },
  {
    n: "02",
    t: "Realism",
    d: "Photorealistic portraits and wildlife rendered with painterly depth.",
  },
  { n: "03", t: "Black & Grey", d: "Timeless shading in the Chicano and fine-line traditions." },
  {
    n: "04",
    t: "Color",
    d: "Saturated, archival pigment work in neo-traditional and illustrative styles.",
  },
  {
    n: "05",
    t: "Cover-Ups",
    d: "Reimagine and overwrite previous work into something you'll love forever.",
  },
  {
    n: "06",
    t: "Consultation",
    d: "Strategic design planning for sleeves, back pieces and lifetime collections.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative bg-ink py-32 lg:py-48">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
        <div className="mb-20 flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-gold" />
              <span className="text-[10px] uppercase tracking-[0.5em] text-gold">
                Disciplines · 03
              </span>
            </div>
            <h2 className="font-display text-5xl leading-[1.05] md:text-7xl lg:text-8xl">
              Six rooms of <span className="italic text-gradient-gold">mastery</span>.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-foreground/60">
            Each discipline is led by a dedicated specialist. Combine techniques for a piece that's
            truly singular.
          </p>
        </div>

        <div className="grid gap-px bg-border lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.8 }}
              className="group relative overflow-hidden bg-ink p-10 transition duration-700 hover:bg-charcoal"
            >
              <div className="absolute right-6 top-6 font-mono text-xs text-gold/60">{s.n}</div>
              <div className="absolute inset-x-0 top-0 h-px gold-line opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

              <div className="mb-12 mt-4">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  className="text-gold transition-transform duration-700 group-hover:rotate-[20deg]"
                >
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.4"
                  />
                  <circle cx="24" cy="24" r="3" fill="currentColor" />
                  <path
                    d="M24 4 L24 44 M4 24 L44 24"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.4"
                  />
                </svg>
              </div>

              <h3 className="font-display text-3xl md:text-4xl">{s.t}</h3>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground/60">{s.d}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
