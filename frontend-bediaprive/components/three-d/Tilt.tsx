"use client";

import React, { useRef } from "react";

interface TiltProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Largest turn, in degrees, when the mouse is at the edge. */
  max?: number;
}

/**
 * Turns its contents towards the mouse. Children marked `depth-layer` with a
 * `--z` value float at that height, so they shift against each other.
 * Touch screens keep the resting pose; see the depth rules in globals.css.
 */
export default function Tilt({ max = 9, className = "", children, ...rest }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--ry", `${(x * 2 * max).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * 2 * max).toFixed(2)}deg`);
  };

  const rest3d = () => {
    ref.current?.style.removeProperty("--rx");
    ref.current?.style.removeProperty("--ry");
  };

  return (
    <div
      {...rest}
      ref={ref}
      onPointerMove={move}
      onPointerLeave={rest3d}
      className={`depth-scene ${className}`}
    >
      <div className="depth-body">{children}</div>
    </div>
  );
}
