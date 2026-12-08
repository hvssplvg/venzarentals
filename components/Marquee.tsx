"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const top = ["Airport transfers", "Weddings", "Corporate travel", "Chauffeur drive"];
const bottom = ["Out of town trips", "Events", "Photo shoots", "Daily hire"];

/** Two lines of text that slide in opposite directions as the page scrolls. */
export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["2%", "-28%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-28%", "2%"]);

  const line = (words: string[]) =>
    [...words, ...words, ...words].map((word, i) => (
      <span key={i}>
        {word}
        <i />
      </span>
    ));

  return (
    <div ref={ref} className="marquee" aria-hidden>
      <motion.div className="marquee-line" style={{ x: left }}>
        {line(top)}
      </motion.div>
      <motion.div className="marquee-line marquee-outline" style={{ x: right }}>
        {line(bottom)}
      </motion.div>
    </div>
  );
}
