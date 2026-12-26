import { Variants } from "framer-motion";

// Unified animation variants for smooth, professional animations
export const smoothEase = [0.25, 0.46, 0.45, 0.94]; // Smooth cubic-bezier easing
export const springEase = { type: "spring", stiffness: 100, damping: 15 };

// Fade animations
export const fadeInUp = {
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: false, margin: "-0px" },
  transition: { duration: 2.1, ease: smoothEase }
};

export const slideInUp = {
  initial: { opacity: 0, y: 100, visibility: "hidden" },
  whileInView: { opacity: 1, y: 0, visibility: "visible" },
  viewport: { once: false, margin: "-80px" },
  transition: { duration: 1.1, ease: smoothEase }
};
export const fadeInDown = {
  initial: { opacity: 0, y: -40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, margin: "-80px" },
  transition: { duration: 0.7, ease: smoothEase }
};


// Scale animations
export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: false, margin: "-80px" },
  transition: { duration: 0.6, ease: smoothEase }
};

// staggercontainervariants
export const staggercontainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    }
  },
  viewport: { once: false, margin: "-80px" }
};

export const staggercontainerFast = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    }
  },
  viewport: { once: false, margin: "-80px" }
};

export const staggercontainerSlow = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    }
  },
  viewport: { once: false, margin: "-80px" }
};

// Item variants for stagger
export const staggerItem = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false },
  transition: { duration: 0.5, ease: smoothEase }
};

export const staggerItemFade = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: false },
  transition: { duration: 0.5, ease: smoothEase }
};

// Hero section specific
export const heroFadeIn: Variants = {
  initial: { opacity: 0, y: 20, filter: "blur(4px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.2,
      ease: "easeOut",
    },
  },
};

// Parallax-like effect
export const parallaxUp = {
  initial: { opacity: 0, y: 80 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, margin: "-100px" },
  transition: { duration: 0.9, ease: smoothEase }
};

export const parallaxDown = {
  initial: { opacity: 0, y: -80 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, margin: "-100px" },
  transition: { duration: 0.9, ease: smoothEase }
};


export const bottomToTop: Variants = {
  hidden: (isMobile: boolean) => ({
    y: isMobile ? 50 : 100,
    opacity: 0,
  }),
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export const opacityInAndOut: Variants = {
  hidden: { scale: 1.2, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 1, ease: "easeOut" },
  },
};

export const opacityAnimation: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

export const bounceAnimation: Variants = {
  bounce: {
    y: [0, -10, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const bounceUp: Variants = {
  bounce: {
    y: [0, -10, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const bounceDown: Variants = {
  bounce: {
    y: [0, 10, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export const fadeInRight: Variants = {
  hidden: (isMobile: boolean) => ({
    opacity: 0,
    x: isMobile ? 20 : 50,
  }),
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export const cardFadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};
