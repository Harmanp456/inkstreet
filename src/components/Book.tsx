import { motion } from "framer-motion";
import { useState } from "react";

const WHATSAPP_NUMBER = "919882464535";

function buildWhatsAppUrl(data: {
  name: string;
  phone: string;
  email: string;
  placement: string;
  date: string;
  budget: string;
  idea: string;
}) {
  const lines = [
    "Hello Ink Street Tattoo! I'd like to book a consultation.",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    data.placement ? `Placement: ${data.placement}` : null,
    data.date ? `Preferred Date: ${data.date}` : null,
    data.budget ? `Budget Range: ${data.budget}` : null,
    `Tattoo Idea: ${data.idea}`,
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function Book() {
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const get = (key: string) => String(formData.get(key) ?? "").trim();

    const data = {
      name: get("name"),
      phone: get("phone"),
      email: get("email"),
      placement: get("placement"),
      date: get("date"),
      budget: get("budget"),
      idea: get("idea"),
    };

    if (!data.name || !data.phone || !data.idea) {
      setError("Please enter your name, phone number, and tattoo idea.");
      return;
    }

    setError(null);
    const url = buildWhatsAppUrl(data);
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="book" className="relative overflow-hidden bg-ink py-32 lg:py-48">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{ background: "var(--gradient-radial-gold)" }}
      />
      <div className="relative mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-12 lg:gap-24 lg:px-12">
        <div className="lg:col-span-5">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-gold" />
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold">Reserve · 09</span>
          </div>
          <h2 className="font-display text-5xl leading-[1.05] md:text-7xl lg:text-8xl">
            Begin your <span className="italic text-gradient-gold">commission</span>.
          </h2>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-foreground/70">
            Share your idea below. We respond within 24 hours with a tailored consultation slot and
            a transparent estimate.
          </p>

          <div className="mt-12 space-y-6 text-sm">
            {[
              [
                "Studio",
                "Shop No- G-51, Homeland City Mall, Near Dominoz Pizza, Chakka Road, Baddi, Baddi-173205, Himachal Pradesh",
              ],
              ["Hours", "Open All 7 Days · 10:00 AM – 8:30 PM"],
              ["Direct", "+91 98824 64535"],
              ["Email", "sainiabhi0035@gmail.com"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-8 border-b border-border/60 pb-3">
                <span className="shrink-0 text-[10px] uppercase tracking-[0.4em] text-foreground/40">
                  {k}
                </span>
                <span className="text-right text-foreground/80">
                  {k === "Direct" ? (
                    <a href="tel:+919882464535" className="transition hover:text-gold">
                      {v}
                    </a>
                  ) : k === "Email" ? (
                    <a href="mailto:sainiabhi0035@gmail.com" className="transition hover:text-gold">
                      {v}
                    </a>
                  ) : (
                    v
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          onSubmit={handleSubmit}
          className="glass relative rounded-sm p-8 md:p-12 lg:col-span-7"
        >
          {whatsappUrl ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex min-h-[400px] flex-col items-center justify-center text-center"
            >
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-gold text-gold">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <motion.path
                    d="M6 16 L13 23 L26 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8 }}
                  />
                </svg>
              </div>
              <h3 className="font-display text-4xl">Ready for WhatsApp.</h3>
              <p className="mt-3 max-w-sm text-sm text-foreground/60">
                Your booking details are pre-filled. Tap send in WhatsApp and Artist Abhi will
                personally reply.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative mt-8 inline-flex items-center justify-center gap-4 overflow-hidden rounded-full bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-ink"
              >
                <span className="relative z-10">Open WhatsApp</span>
                <span className="relative z-10 transition group-hover:translate-x-1">→</span>
                <span className="absolute inset-0 -translate-x-full bg-gold-bright transition-transform duration-500 group-hover:translate-x-0" />
              </a>
              <button
                type="button"
                onClick={() => setWhatsappUrl(null)}
                className="mt-5 text-[10px] uppercase tracking-[0.3em] text-foreground/50 transition hover:text-gold"
              >
                Send another request
              </button>
            </motion.div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Full Name *" name="name" required />
              <Field label="Phone *" name="phone" type="tel" required />
              <Field label="Email" name="email" type="email" className="md:col-span-2" />
              <Field label="Placement" name="placement" placeholder="Forearm, ribs, sleeve…" />
              <Field label="Preferred Date" name="date" type="date" />
              <Field
                label="Budget Range"
                name="budget"
                placeholder="₹1,500 – ₹70K"
                className="md:col-span-2"
              />
              <div className="md:col-span-2">
                <label
                  htmlFor="idea"
                  className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-foreground/50"
                >
                  Tattoo Idea *
                </label>
                <textarea
                  id="idea"
                  name="idea"
                  rows={4}
                  required
                  className="w-full resize-none border-b border-border bg-transparent py-3 text-base outline-none transition focus:border-gold"
                  placeholder="Describe the concept, style and references…"
                />
              </div>
              {error && <p className="text-xs text-destructive md:col-span-2">{error}</p>}
              <button
                type="submit"
                className="group relative mt-4 inline-flex items-center justify-center gap-4 overflow-hidden rounded-full bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-ink md:col-span-2"
              >
                <span className="relative z-10">Send via WhatsApp</span>
                <span className="relative z-10 transition group-hover:translate-x-1">→</span>
                <span className="absolute inset-0 -translate-x-full bg-gold-bright transition-transform duration-500 group-hover:translate-x-0" />
              </button>
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  className = "",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  className?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-foreground/50"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full border-b border-border bg-transparent py-3 text-base outline-none transition focus:border-gold"
      />
    </div>
  );
}
