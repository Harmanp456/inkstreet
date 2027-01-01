import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import studioImg from "@/assets/studio.png";

export function Studio() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <section ref={ref} className="relative h-[80vh] min-h-[500px] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={studioImg}
          alt="Ink Street studio interior"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/30 to-ink" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-center px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-6 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-gold" />
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold">The Studio · 05</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl font-display text-5xl leading-[1.05] md:text-7xl lg:text-8xl"
        >
          A private sanctuary, <br />
          <span className="italic text-gradient-gold">not a parlour</span>.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 max-w-xl text-sm leading-relaxed text-foreground/70 md:text-base"
        >
          Hospital-grade sterilisation. Single-use cartridges. Climate-controlled studio rooms
          designed for sittings that last from one hour to twelve.
        </motion.p>
      </div>
    </section>
  );
}
