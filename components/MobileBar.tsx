"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { useBooking } from "./Booking";

/** Sticky booking bar for phones. Appears once the hero is out of view. */
export default function MobileBar() {
  const { open } = useBooking();
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 560));

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="mobile-bar"
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="icon-btn" href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`}>
            <Phone size={19} aria-hidden />
          </a>
          <button type="button" className="btn btn-gold btn-block" onClick={() => open()}>
            Book a car
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
