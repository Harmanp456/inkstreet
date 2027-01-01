import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let rx = 0,
      ry = 0,
      dx = 0,
      dy = 0;
    const move = (e: MouseEvent) => {
      dx = e.clientX;
      dy = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    const tick = () => {
      rx += (dx - rx) * 0.15;
      ry += (dy - ry) * 0.15;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(tick);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHover(!!t.closest("a, button, [data-cursor='hover']"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    tick();
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
        style={{
          width: hover ? 60 : 36,
          height: hover ? 60 : 36,
          marginLeft: hover ? -30 : -18,
          marginTop: hover ? -30 : -18,
          border: "1px solid var(--gold)",
          borderRadius: "9999px",
          transition: "width 0.3s, height 0.3s, margin 0.3s, background 0.3s",
          background: hover ? "color-mix(in oklab, var(--gold) 12%, transparent)" : "transparent",
          backdropFilter: "invert(0.05)",
        }}
      />
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
        style={{
          width: 4,
          height: 4,
          marginLeft: -2,
          marginTop: -2,
          background: "var(--gold-bright)",
          borderRadius: "9999px",
          boxShadow: "0 0 12px var(--gold)",
        }}
      />
    </>
  );
}
