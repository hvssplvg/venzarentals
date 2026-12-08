"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  children?: React.ReactNode;
};

/** Shared section heading that rises into place when scrolled into view. */
export default function SectionHead({ eyebrow, title, text, children }: Props) {
  return (
    <motion.div
      className="section-head"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: 0.1 }}
    >
      <div>
        <motion.p
          className="eyebrow"
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.7, ease }}
        >
          <span className="eyebrow-line" />
          {eyebrow}
        </motion.p>
        <span className="mask">
          <motion.h2
            className="display"
            variants={{ hidden: { y: "105%" }, show: { y: 0 } }}
            transition={{ duration: 1, ease }}
          >
            {title}
          </motion.h2>
        </span>
        {text && (
          <motion.p
            className="lede"
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.8, ease }}
          >
            {text}
          </motion.p>
        )}
      </div>
      {children}
    </motion.div>
  );
}
