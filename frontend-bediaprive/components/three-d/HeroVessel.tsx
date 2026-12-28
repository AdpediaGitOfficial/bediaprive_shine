"use client";

import { useEffect, useRef } from "react";

/**
 * A clay vessel turning on a potter's wheel, slowly being reshaped from one
 * form to the next. It is lit by, and reflects, the site's own dining-room
 * photo. three.js is only downloaded once the page has settled, and the scene
 * stops drawing whenever it is off screen.
 *
 * Without WebGL the canvas simply stays empty and the hero video carries on.
 */
export default function HeroVessel({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      try {
        const { createVesselScene } = await import("./vesselScene");
        if (disposed) return;
        cleanup = createVesselScene(host);
      } catch (err) {
        console.warn("3D hero unavailable, showing the video only", err);
      }
    };

    // Let the text and video come first.
    const timer = window.setTimeout(start, 250);

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      cleanup();
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className={className} />;
}
