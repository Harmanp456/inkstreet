import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import process from "@/assets/process.png";

const STEPS = [
  {
    n: "01",
    t: "Consultation",
    d: "A private 60-minute session to map your concept, references and placement.",
  },
  {
    n: "02",
    t: "Design",
    d: "Two to four weeks of hand-drawn iteration until the artwork is undeniably right.",
  },
  {
    n: "03",
    t: "Approval",
    d: "Stencil placed on skin. We refine until every curve sits perfectly with your anatomy.",
  },
  {
    n: "04",
    t: "Session",
    d: "Pigment is laid in single or multi-day sittings, climate-controlled and uninterrupted.",
  },
  {
    n: "05",
    t: "Aftercare",
    d: "A 12-week guided healing protocol with check-ins and complimentary touch-ups.",
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" ref={ref} className="relative bg-background py-32 lg:py-48">
      <div className="mx-auto max-w-[1300px] px-6 lg:px-12">
        <div className="mb-20 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-gold" />
              <span className="text-[10px] uppercase tracking-[0.5em] text-gold">
                The Ritual · 06
              </span>
            </div>
            <h2 className="font-display text-5xl leading-[1.05] md:text-7xl lg:text-8xl">
              From idea to <span className="italic text-gradient-gold">forever</span>.
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9 }}
            className="relative overflow-hidden border border-border bg-card/40 lg:col-span-6"
          >
            <img
              src={process}
              alt="Tattoo process"
              className="h-[280px] w-full object-contain object-center bg-black/20 p-4 grayscale-[15%] sm:h-[360px] lg:h-[420px]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="text-[10px] uppercase tracking-[0.5em] text-gold">Studio View</div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/75">
                A calm, sterile, and carefully lit space designed for consultation, design review,
                and uninterrupted sessions.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="relative ml-4 md:ml-0">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-0 top-0 w-px bg-gold md:left-1/2 md:-translate-x-1/2"
          />

          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`relative mb-20 grid items-center gap-8 md:grid-cols-2 md:gap-16 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div
                className={`pl-10 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"}`}
              >
                <div className="mb-2 font-mono text-xs text-gold">STEP {s.n}</div>
                <h3 className="font-display text-4xl md:text-5xl">{s.t}</h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/60 md:max-w-none">
                  {s.d}
                </p>
              </div>
              <div className="absolute left-0 top-1 md:left-1/2 md:-translate-x-1/2">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-gold bg-background">
                  <div className="h-2 w-2 rounded-full bg-gold" />
                  <div
                    className="absolute inset-0 animate-ping rounded-full border border-gold/40"
                    style={{ animationDuration: "3s" }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
