import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const FAQS = [
  {
    q: "How are sessions priced?",
    a: "Sessions are charged at a flat day-rate, scaled by complexity and artist seniority. Custom pieces start at ₹1,500; sleeves range from ₹30K–₹70K. All quotes are honoured for 90 days.",
  },
  {
    q: "Does it hurt?",
    a: "Sensation varies by placement. We use medical-grade numbing protocols, climate-controlled rooms and unlimited breaks. Most clients describe it as meditative more than painful.",
  },
  {
    q: "How long does healing take?",
    a: "Surface healing takes 2–3 weeks; full skin remodelling takes 12 weeks. You'll receive a personalised aftercare kit and bi-weekly check-ins from our team.",
  },
  {
    q: "How far in advance should I book?",
    a: "We accept six new clients per week. The waitlist is currently 6–10 weeks; large custom pieces 3–4 months.",
  },
  {
    q: "Are hygiene standards certified?",
    a: "Yes. Single-use cartridges, autoclave-sterilised tools, BBP-certified artists and bi-annual independent audits.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative bg-background py-32 lg:py-48">
      <div className="mx-auto grid max-w-[1300px] gap-16 px-6 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-gold" />
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold">Questions · 08</span>
          </div>
          <h2 className="font-display text-5xl leading-[1.05] md:text-6xl">
            The fine <span className="italic text-gradient-gold">print</span>.
          </h2>
        </div>
        <div className="lg:col-span-8">
          {FAQS.map((f, i) => (
            <div key={i} className="border-b border-border">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-8 py-8 text-left transition hover:text-gold"
              >
                <span className="font-display text-2xl md:text-3xl">{f.q}</span>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold transition-transform duration-500 ${open === i ? "rotate-45 bg-gold/10" : ""}`}
                >
                  +
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-xl pb-8 text-sm leading-relaxed text-foreground/60 md:text-base">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
