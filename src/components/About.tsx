import { motion } from "framer-motion";
import portrait from "@/assets/image.png";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-background py-32 lg:py-48">
      <div className="mx-auto grid max-w-[1500px] gap-16 px-6 lg:grid-cols-12 lg:gap-24 lg:px-12">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="relative overflow-hidden">
            <motion.img
              src={portrait}
              alt="Lead artist portrait"
              width={1024}
              height={1280}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover grayscale-[20%]"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 1.2 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 border border-gold/40 lg:block" />
          <div className="absolute -left-4 top-1/2 hidden -translate-y-1/2 -rotate-90 text-[10px] uppercase tracking-[0.5em] text-gold lg:block">
            Founder · Head Artist
          </div>
        </motion.div>

        {/* Content */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-6 flex items-center gap-4"
          >
            <span className="h-px w-12 bg-gold" />
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold">
              The Artist · 02
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-display text-5xl leading-[1.05] md:text-7xl lg:text-8xl"
          >
            A decade of <span className="italic text-gradient-gold">devotion</span> to the needle.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 1 }}
            className="mt-10 max-w-2xl text-base leading-relaxed text-foreground/70"
          >
            Artist Abhi founded Ink Street to escape the assembly-line tattoo culture of urban
            India. The studio accepts only six clients per week — each piece is hand-drawn, refined
            over multiple sittings, and built to outlive trends. From hyper-real portraits to
            whisper-fine line work, every tattoo is a one-of-one collaboration between artist and
            wearer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="mt-10 max-w-2xl text-base leading-relaxed text-foreground/70"
          >
            <h3 className="font-display text-2xl text-foreground/90">Piercing</h3>
            <p className="mt-4">
              We offer professional ear, nose, and body piercing using sterile, single-use needles
              and implant-grade jewellery. Our piercer follows strict hygiene protocols and provides
              detailed aftercare guidance and healing check-ins to ensure safe, long-lasting
              results.
            </p>
            <ul className="mt-4 space-y-2 text-foreground/70">
              <li>Ear: lobe, helix, tragus, conch</li>
              <li>Nose: nostril, septum</li>
              <li>Body: navel, nipple, surface piercings</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1 }}
            className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-10"
          >
            {[
              { n: "8", l: "Years" },
              { n: "5K+", l: "Sessions" },
              { n: "100%", l: "Satisfaction" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-5xl text-gradient-gold md:text-6xl">{s.n}</div>
                <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-foreground/50">
                  {s.l}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-14 border-l border-gold pl-6 font-display text-2xl italic text-foreground/80 md:text-3xl"
          >
            "Skin is the only canvas that breathes back. I treat every millimetre with that
            reverence."
            <footer className="mt-4 text-[10px] not-italic tracking-[0.4em] text-gold">
              — Artist Abhi, Founder & Head Artist
            </footer>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
