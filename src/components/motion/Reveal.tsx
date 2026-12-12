"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Seconds to wait before animating — use for gentle stagger in grids. */
  delay?: number;
  /** Vertical travel in px */
  y?: number;
  /** Render as a list item so Reveal can sit directly inside <ul>/<ol>. */
  as?: "div" | "li";
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Fades content up once as it scrolls into view. Respects the user's
 * reduced-motion preference via the MotionConfig in MotionProvider.
 */
export function Reveal({ delay = 0, y = 22, as = "div", children, ...rest }: RevealProps) {
  // Both share the same motion props; cast so TypeScript accepts either element.
  const Component = (as === "li" ? motion.li : motion.div) as typeof motion.div;
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, ease, delay }}
      {...rest}
    >
      {children}
    </Component>
  );
}
