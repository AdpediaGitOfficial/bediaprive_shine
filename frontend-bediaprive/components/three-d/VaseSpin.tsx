"use client";

import { useEffect, useRef, useState } from "react";

// Each colour is one sheet of rendered frames (public/images/clay/spin-*.webp),
// six across, covering one full turn of the wheel.
const CLAYS = [
  { id: "terra", label: "Terracotta", frames: 36, swatch: "#8f4527" },
  { id: "ivory", label: "Ivory", frames: 24, swatch: "#f1e8da" },
  { id: "coal", label: "Charcoal", frames: 24, swatch: "#2d2825" },
] as const;

type Clay = (typeof CLAYS)[number];

/** The vase on the wheel: drag or scroll to spin it, dots to change the clay. */
export default function VaseSpin() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chooseRef = useRef<(clay: Clay) => void>(() => {});
  const [active, setActive] = useState<Clay["id"]>("terra");

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sheets = new Map<string, Promise<HTMLImageElement>>();
    let clay: Clay = CLAYS[0];
    let wanted: Clay = clay;
    let sheet: HTMLImageElement | null = null;
    let turn = 0; // in full turns
    let speed = 0; // turns per frame
    let heldAt: number | null = null;
    let lastDrag = 0;
    let raf = 0;
    let visible = true;
    let alive = true;
    let drawn = "";

    const load = ({ id }: Clay) => {
      let pending = sheets.get(id);
      if (!pending) {
        pending = (async () => {
          const image = new Image();
          image.src = `/images/clay/spin-${id}.webp`;
          await image.decode();
          return image;
        })();
        sheets.set(id, pending);
        pending.catch(() => sheets.delete(id));
      }
      return pending;
    };

    const draw = () => {
      if (!sheet) return;
      const n = clay.frames;
      const i = ((Math.round(turn * n) % n) + n) % n;
      const key = clay.id + i;
      if (key === drawn) return;
      drawn = key;
      const w = sheet.width / 6;
      const h = sheet.height / (n / 6);
      ctx.drawImage(sheet, (i % 6) * w, Math.floor(i / 6) * h, w, h, 0, 0, canvas.width, canvas.height);
    };

    const tick = () => {
      raf = 0;
      if (heldAt === null) {
        turn += speed;
        speed *= 0.972;
      }
      draw();
      if (visible && (heldAt !== null || Math.abs(speed) > 0.0006)) run();
    };
    const run = () => {
      raf ||= requestAnimationFrame(tick);
    };

    const show = async (next: Clay, push: number) => {
      wanted = next;
      try {
        const image = await load(next);
        if (!alive || wanted !== next) return;
        clay = next;
        sheet = image;
        if (!still) speed = push;
        draw();
        run();
      } catch {
        // The still picture underneath stays in place.
      }
    };

    chooseRef.current = (next) => show(next, 0.028);
    show(CLAYS[0], 0.0375);

    const down = (e: PointerEvent) => {
      heldAt = e.clientX;
      lastDrag = 0;
      speed = 0;
      canvas.setPointerCapture(e.pointerId);
      run();
    };
    const move = (e: PointerEvent) => {
      if (heldAt === null) return;
      const by = ((e.clientX - heldAt) / canvas.clientWidth) * 0.9;
      heldAt = e.clientX;
      turn += by;
      lastDrag = lastDrag * 0.6 + by * 0.4;
    };
    const up = () => {
      if (heldAt === null) return;
      heldAt = null;
      speed = still ? 0 : Math.max(-0.055, Math.min(0.055, lastDrag));
      run();
    };
    let lastY = window.scrollY;
    const scroll = () => {
      const y = window.scrollY;
      if (visible && !still) {
        turn += (y - lastY) / 1440;
        draw();
      }
      lastY = y;
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    window.addEventListener("scroll", scroll, { passive: true });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) run();
    });
    seen.observe(canvas);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      seen.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        width={912}
        height={1080}
        role="img"
        aria-label="A glazed vase on a potter's wheel. Drag to spin it."
        className="clay-vase"
      />
      <div role="group" aria-label="Clay colour" className="clay-swatches">
        {CLAYS.map((clay) => (
          <button
            key={clay.id}
            type="button"
            aria-label={clay.label}
            aria-pressed={active === clay.id}
            onClick={() => {
              setActive(clay.id);
              chooseRef.current(clay);
            }}
          >
            <span style={{ background: clay.swatch }} />
          </button>
        ))}
      </div>
    </>
  );
}
