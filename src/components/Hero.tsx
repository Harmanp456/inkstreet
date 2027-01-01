import { motion } from "framer-motion";
import heroImg from "@/assets/hero-tattoo.jpg";

const word = {
  hidden: { opacity: 0, y: 60 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 2.6 + i * 0.12, duration: 1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink grain"
    >
      {/* Background image with slow zoom */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={heroImg}
          alt="Tattoo artist at work"
          width={1920}
          height={1280}
          className="h-full w-full object-cover opacity-65"
        />
      </motion.div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-[var(--gradient-cinematic)]" />
      <div
        className="absolute inset-0 opacity-60"
        style={{ background: "var(--gradient-radial-gold)" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/75 to-transparent" />

      {/* Floating particles */}
      {[...Array(14)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-gold/60"
          style={{
            left: `${(i * 73) % 100}%`,
            top: `${(i * 41) % 100}%`,
            boxShadow: "0 0 8px var(--gold)",
          }}
          animate={{ y: [0, -40, 0], opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: 6 + (i % 4), repeat: Infinity, delay: i * 0.3 }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-6 pt-28 pb-24 lg:px-12 lg:pt-32 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8 }}
          className="mb-6 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-gold" />
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold">
            India's Premium Tattoo Studio · Est. 2014
          </span>
        </motion.div>

        <h1 className="font-display text-[clamp(3.25rem,min(11vw,13svh),10.5rem)] leading-[0.92] tracking-tight">
          <span className="block overflow-hidden">
            <motion.span
              variants={word}
              custom={0}
              initial="hidden"
              animate="show"
              className="block"
            >
              Your Skin.
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              variants={word}
              custom={1}
              initial="hidden"
              animate="show"
              className="block italic text-gradient-gold"
            >
              Our Canvas.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2, duration: 0.8 }}
          className="mt-7 max-w-xl text-sm leading-relaxed text-foreground/70 md:text-base"
        >
          Bespoke tattoos crafted with surgical precision and uncompromising artistry. A private
          studio for those who consider their body a gallery.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.8 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href="#book"
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-ink transition"
          >
            <span className="relative z-10">Book a Consultation</span>
            <span className="relative z-10 transition group-hover:translate-x-1">→</span>
            <span className="absolute inset-0 -translate-x-full bg-gold-bright transition-transform duration-500 group-hover:translate-x-0" />
          </a>
          <a
            href="#work"
            className="group inline-flex items-center gap-3 px-4 py-4 text-xs uppercase tracking-[0.3em] text-foreground/80 transition hover:text-gold"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 transition group-hover:border-gold">
              ▶
            </span>
            Explore Artwork
          </a>
        </motion.div>
      </div>

      {/* Bottom marquee + scroll cue */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-6 pb-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.8 }}
          className="hidden gap-12 text-[10px] uppercase tracking-[0.4em] text-foreground/40 md:flex"
        >
          <span>5,000+ Sessions</span>
          <span>8 Years Crafting</span>
          <span>Awwwards Featured</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.8 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-foreground/40">Scroll</span>
          <div className="h-12 w-px overflow-hidden bg-foreground/10">
            <motion.div
              animate={{ y: [-48, 48] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-6 w-px bg-gold"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
