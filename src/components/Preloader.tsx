import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="relative flex flex-col items-center gap-8">
            {/* Tattoo pen / ink SVG icon */}
            <motion.svg
              width="72"
              height="72"
              viewBox="0 0 72 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ filter: "drop-shadow(0 0 10px var(--gold))" }}
            >
              {/* Pen barrel */}
              <motion.rect
                x="30"
                y="8"
                width="12"
                height="36"
                rx="4"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, ease: "easeInOut" }}
              />
              {/* Grip band */}
              <motion.rect
                x="30"
                y="38"
                width="12"
                height="6"
                rx="1"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.8, ease: "easeInOut" }}
              />
              {/* Needle tip */}
              <motion.path
                d="M36 44 L33 54 L36 62 L39 54 Z"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="1.2"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 1.0, ease: "easeInOut" }}
              />
              {/* Needle point */}
              <motion.circle
                cx="36"
                cy="63"
                r="1.5"
                fill="var(--gold)"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: 1.5 }}
              />
              {/* Ink drop */}
              <motion.path
                d="M36 66 Q34 69 36 71 Q38 69 36 66Z"
                fill="var(--gold)"
                initial={{ scale: 0, opacity: 0, originX: "36px", originY: "66px" }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 1.7 }}
              />
              {/* Top cap */}
              <motion.rect
                x="30"
                y="5"
                width="12"
                height="5"
                rx="2"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, delay: 0.3, ease: "easeInOut" }}
              />
            </motion.svg>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="text-center"
            >
              <p className="font-display text-3xl tracking-[0.2em] text-foreground">INK STREET</p>
              <p className="mt-1 text-[10px] tracking-[0.6em] text-gold">TATTOO STUDIO</p>
            </motion.div>
            <motion.div
              className="h-px w-48 overflow-hidden bg-border"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                className="h-full bg-gold"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.2, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
