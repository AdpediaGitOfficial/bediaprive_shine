"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Stands its contents up from a laid-back angle as they scroll into view. */
export default function RiseIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.45"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const z = useTransform(scrollYProgress, [0, 1], [-160, 0]);

  return (
    <div ref={ref} className={className} style={{ perspective: 1400 }}>
      <motion.div style={still ? undefined : { rotateX, z, transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
    </div>
  );
}
