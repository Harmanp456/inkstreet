import { motion } from "framer-motion";

const words = [
  "Realism",
  "Blackwork",
  "Fine Line",
  "Color",
  "Japanese",
  "Portrait",
  "Cover-Up",
  "Geometric",
];

export function Marquee() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-ink py-10">
      <motion.div
        className="flex gap-16 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {[...words, ...words, ...words].map((w, i) => (
          <div key={i} className="flex items-center gap-16">
            <span className="font-display text-5xl italic text-foreground/15 md:text-7xl">{w}</span>
            <span className="text-gold text-3xl">✦</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
