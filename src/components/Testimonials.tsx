import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const ITEMS = [
  {
    q: "I got my baby footprint tattoo and it was an amazing experience. Artist Abhi did a wonderful job. Highly recommended!",
  },
  {
    q: "Amazing tattoo work by Artist Abhi. The studio is professional and delivers excellent quality tattoos.",
  },
  {
    q: "Got a name tattoo done by Artist Abhi. Great work quality and the studio vibes are amazing.",
  },
  {
    q: "The artists are very polite, highly experienced, and provide excellent guidance throughout the tattoo process.",
  },
  {
    q: "Good artist with a beautiful studio ambiance. Very comfortable and welcoming environment.",
  },
  {
    q: "Clean lines and perfect detailing. The tattoo turned out exactly as I imagined. Loved it!",
  },
  {
    q: "Amazing tattoo work by Artist Abhi. Professional service and outstanding results.",
  },
  {
    q: "One of the most hygienic tattoo studios. Artist Abhi is highly skilled, professional, and pays attention to every detail.",
  },
  {
    q: "Best tattoo artist in the city. Incredible artwork and a great overall experience.",
  },
  {
    q: "Extremely professional service that exceeded my expectations.",
  },
  {
    q: "Amazing work and excellent craftsmanship. Highly recommended.",
  },
  {
    q: "Got a neck tattoo done by Artist Abhi. Fantastic experience and outstanding quality.",
  },
  {
    q: "Highly skilled tattoo artist with great attention to detail and creativity.",
  },
  {
    q: "Excellent tattoo work. Truly one of the best experiences in Baddi.",
  },
  {
    q: "The studio is attractive and well-maintained. Artist Abhi's talent and dedication are reflected in every tattoo.",
  },
  {
    q: "Extremely satisfied with the work and service. The studio is clean, relaxing, and customer-focused.",
  },
  {
    q: "My first tattoo experience was incredible. Artist Abhi is very skilled and made the entire process comfortable and enjoyable.",
  },
  {
    q: "Great ambiance and surprisingly painless tattoo experience.",
  },
  {
    q: "Wonderful experience. Professional service and a beautifully executed tattoo.",
  },
  {
    q: "I got a portrait tattoo and the result exceeded my expectations. Highly recommended for anyone looking for quality work.",
  },
  {
    q: "Excellent tattoo removal service with great results and customer care.",
  },
  {
    q: "Professional, clean, punctual, and high-quality service. A truly trustworthy tattoo studio.",
  },
  {
    q: "Very humble and talented artist. Great experience from start to finish.",
  },
  {
    q: "My first tattoo experience was amazing. The design, safety standards, and professionalism were outstanding.",
  },
  {
    q: "Excellent artist and an even better person. Outstanding work quality and customer service.",
  },
  {
    q: "Professional team with excellent suggestions and attention to customer satisfaction.",
  },
  {
    q: "Got my first piercing here. Experienced staff, great service, and a wonderful overall experience.",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-xl text-gold">
      {"★★★★★".split("").map((s, idx) => (
        <span key={idx}>{s}</span>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0);
  const cur = ITEMS[i];

  useEffect(() => {
    const timer = setInterval(() => {
      setI((p) => (p + 1) % ITEMS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [tick]);

  function go(dir: 1 | -1) {
    setI((p) => (p + dir + ITEMS.length) % ITEMS.length);
    setTick((t) => t + 1);
  }

  return (
    <section className="relative overflow-hidden bg-ink py-32 lg:py-48">
      <div
        className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--gradient-radial-gold)" }}
      />
      <div className="mx-auto max-w-[1300px] px-6 lg:px-12">
        <div className="mb-16 flex items-center gap-4">
          <span className="h-px w-12 bg-gold" />
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold">Words · 07</span>
        </div>

        {/* Google Rating Badge */}
        <div className="mb-12 inline-flex items-center gap-4 rounded-full border border-gold/30 bg-gold/5 px-6 py-3">
          <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-label="Google">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <div className="flex items-center gap-2">
            <Stars />
            <span className="font-display text-lg text-gold">4.9</span>
          </div>
          <span className="text-[11px] uppercase tracking-widest text-foreground/50">
            322+ Google Reviews
          </span>
        </div>

        <motion.blockquote
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl leading-[1.2] md:text-5xl lg:text-6xl"
        >
          <span className="text-gold">"</span>
          {cur.q}
          <span className="text-gold">"</span>
        </motion.blockquote>

        <motion.div
          key={`m-${i}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-wrap items-end justify-between gap-8 border-t border-border pt-8"
        >
          <div>
            <Stars />
          </div>
          <div className="flex items-center gap-6">
            <span className="font-mono text-xs text-foreground/40">
              {String(i + 1).padStart(2, "0")} / {String(ITEMS.length).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => go(-1)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border transition hover:border-gold hover:text-gold"
                aria-label="Previous review"
              >
                ←
              </button>
              <button
                onClick={() => go(1)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border transition hover:border-gold hover:text-gold"
                aria-label="Next review"
              >
                →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
