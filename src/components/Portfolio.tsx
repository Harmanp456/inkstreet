import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import twName1 from "@/assets/tw-name-1.jpeg";
import twCalligraphy1 from "@/assets/tw-calligraphy-1.jpeg";
import twColor1 from "@/assets/tw-color-1.jpeg";
import twColor2 from "@/assets/tw-color-2.jpeg";
import twSpiritual1 from "@/assets/tw-spiritual-1.jpeg";
import twSpiritual2 from "@/assets/tw-spiritual-2.jpeg";
import twSpiritual3 from "@/assets/tw-spiritual-3.jpeg";
import twSpiritual4 from "@/assets/tw-spiritual-4.jpeg";
import twSpiritual5 from "@/assets/tw-spiritual-5.jpeg";
import twSpiritual6 from "@/assets/tw-spiritual-6.jpeg";
import twSpiritual7 from "@/assets/tw-spiritual-7.jpeg";
import twSpiritual8 from "@/assets/tw-spiritual-8.jpeg";
import twMandala1 from "@/assets/tw-mandala-1.jpeg";
import twMandala2 from "@/assets/tw-mandala-2.jpeg";
import twBlackgrey1 from "@/assets/tw-blackgrey-1.jpeg";
import twBlackgrey2 from "@/assets/tw-blackgrey-2.jpeg";
import twBlackgrey3 from "@/assets/tw-blackgrey-3.jpeg";
import twSleeve1 from "@/assets/tw-sleeve-1.jpeg";
import twSleeve2 from "@/assets/tw-sleeve-2.jpeg";
import twSleeve3 from "@/assets/tw-sleeve-3.jpeg";
import twPortrait1 from "@/assets/tw-portrait-1.jpeg";
import twPiercing2 from "@/assets/tw-piercing-2.jpeg";
import twSpiritual9 from "@/assets/tw-spiritual-9.jpg";
import twSpiritual10 from "@/assets/tw-spiritual-10.jpg";
import twName2 from "@/assets/tw-name-2.jpg";
import twColor3 from "@/assets/tw-color-3.jpg";
import twBlackgrey4 from "@/assets/tw-blackgrey-4.jpg";
import twBlackgrey5 from "@/assets/tw-blackgrey-5.jpg";
import twBlackgrey6 from "@/assets/tw-blackgrey-6.jpg";
import twBlackgrey7 from "@/assets/tw-blackgrey-7.jpg";
import twBlackgrey8 from "@/assets/tw-blackgrey-8.jpg";

const ITEMS = [
  { src: twName1, cat: "Name & Calligraphy", title: "Ravinder Sarita" },
  { src: twCalligraphy1, cat: "Name & Calligraphy", title: "Jastar Singh" },
  { src: twSpiritual1, cat: "Spiritual", title: "Trishul Sanskrit" },
  { src: twSpiritual2, cat: "Spiritual", title: "Shiva & Lion" },
  { src: twSpiritual3, cat: "Spiritual", title: "The End is the Beginning" },
  { src: twSpiritual4, cat: "Spiritual", title: "Trishul Damru Om" },
  { src: twSpiritual5, cat: "Spiritual", title: "Shiva & Ram" },
  { src: twSpiritual6, cat: "Spiritual", title: "Om Sun" },
  { src: twSpiritual7, cat: "Spiritual", title: "Om Namah Shivay" },
  { src: twSpiritual8, cat: "Spiritual", title: "Trishul Watercolor" },
  { src: twMandala1, cat: "Mandala", title: "Armband Mandala I" },
  { src: twMandala2, cat: "Mandala", title: "Armband Mandala II" },
  { src: twColor1, cat: "Color", title: "Music & Journey Sleeve" },
  { src: twColor2, cat: "Color", title: "Mickey Mouse" },
  { src: twBlackgrey1, cat: "Black & Grey", title: "Mountain Compass" },
  { src: twBlackgrey2, cat: "Black & Grey", title: "Scrooge McDuck" },
  { src: twBlackgrey3, cat: "Black & Grey", title: "Eye, Rose & Clock" },
  { src: twSleeve1, cat: "Sleeve", title: "Time Is Money" },
  { src: twSleeve2, cat: "Sleeve", title: "Eagle & Familia" },
  { src: twSleeve3, cat: "Sleeve", title: "LA City Sleeve" },
  { src: twPortrait1, cat: "Portrait", title: "Portrait I" },
  { src: twPiercing2, cat: "Piercing", title: "Ear Piercing" },
  { src: twSpiritual9, cat: "Spiritual", title: "Krishna Flute & Feather" },
  { src: twSpiritual10, cat: "Spiritual", title: "Trishul Damru Om II" },
  { src: twName2, cat: "Name & Calligraphy", title: "Floral Initial A" },
  { src: twColor3, cat: "Color", title: "Butterfly & Floral" },
  { src: twBlackgrey4, cat: "Black & Grey", title: "Believe Mountains" },
  { src: twBlackgrey5, cat: "Black & Grey", title: "Memento Mori" },
  { src: twBlackgrey6, cat: "Black & Grey", title: "Roaring Lion" },
  { src: twBlackgrey7, cat: "Black & Grey", title: "Phoenix Armband" },
  { src: twBlackgrey8, cat: "Black & Grey", title: "Phoenix Armband II" },
];

const CATS = [
  "All",
  "Spiritual",
  "Mandala",
  "Portrait",
  "Sleeve",
  "Black & Grey",
  "Color",
  "Name & Calligraphy",
  "Piercing",
];

export function Portfolio() {
  const [cat, setCat] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const items = cat === "All" ? ITEMS : ITEMS.filter((it) => it.cat === cat);

  return (
    <section id="work" className="relative bg-background py-32 lg:py-48">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-gold" />
              <span className="text-[10px] uppercase tracking-[0.5em] text-gold">
                The Archive · 04
              </span>
            </div>
            <h2 className="font-display text-5xl leading-[1.05] md:text-7xl lg:text-8xl">
              Selected <span className="italic text-gradient-gold">works</span>.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.3em] transition ${
                  cat === c
                    ? "border-gold bg-gold text-ink"
                    : "border-border text-foreground/60 hover:border-gold hover:text-gold"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((it, i) => (
              <motion.button
                key={it.src}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: (i % 4) * 0.05, duration: 0.5 }}
                onClick={() => setLightbox(it.src)}
                className="group relative aspect-square overflow-hidden bg-charcoal"
                data-cursor="hover"
              >
                <img
                  src={it.src}
                  alt={it.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-90" />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="text-[9px] uppercase tracking-[0.4em] text-gold">{it.cat}</div>
                  <div className="font-display text-lg leading-tight">{it.title}</div>
                </div>
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-ink/40 text-gold opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100">
                  ↗
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 flex justify-center">
          <a
            href="#book"
            className="group inline-flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-foreground/70 transition hover:text-gold"
          >
            <span className="h-px w-8 bg-gold transition-all duration-500 group-hover:w-16" />
            Commission a piece
            <span className="transition group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>

      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-ink/95 p-6 backdrop-blur-xl"
        >
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={lightbox}
            alt=""
            className="max-h-[90vh] max-w-[90vw] object-contain shadow-2xl"
          />
          <button
            onClick={() => setLightbox(null)}
            className="absolute right-6 top-6 text-2xl text-gold"
            aria-label="Close"
          >
            ✕
          </button>
        </motion.div>
      )}
    </section>
  );
}
