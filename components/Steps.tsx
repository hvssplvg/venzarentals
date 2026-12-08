"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { steps } from "@/lib/site";
import { useBooking } from "./Booking";
import SectionHead from "./SectionHead";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Steps() {
  const { open } = useBooking();
  const ref = useRef<HTMLDivElement>(null);

  // The gold line draws itself across the steps as you scroll past them.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="how" className="section">
      <SectionHead
        eyebrow="How it works"
        title={
          <>
            Booked in <em>three steps.</em>
          </>
        }
      >
        <button type="button" className="btn btn-gold" onClick={() => open()}>
          Start a booking
        </button>
      </SectionHead>

      <div ref={ref} className="steps-wrap">
        <span className="steps-track" aria-hidden>
          <motion.span style={{ scaleX: line }} />
        </span>
        <ol className="steps">
        {steps.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: i * 0.14, ease }}
          >
            <span className="step-no">{String(i + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </motion.li>
        ))}
        </ol>
      </div>
    </section>
  );
}
