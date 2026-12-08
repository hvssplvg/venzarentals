"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Ghost, MapPin, Phone } from "lucide-react";
import { closingImage, img, site } from "@/lib/site";
import { useBooking } from "./Booking";
import Logo from "./Logo";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Footer() {
  const { open } = useBooking();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);

  return (
    <footer id="contact" className="footer">
      <div ref={ref} className="closing">
        <motion.img
          src={img(closingImage, 2000)}
          alt=""
          loading="lazy"
          style={{ y }}
          aria-hidden
        />
        <div className="closing-shade" aria-hidden />
        <motion.div
          className="closing-copy"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-120px" }}
          transition={{ staggerChildren: 0.12 }}
        >
          <motion.p
            className="eyebrow"
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.7, ease }}
          >
            <span className="eyebrow-line" />
            Book today
          </motion.p>
          <span className="mask">
            <motion.h2
              className="display display-xl"
              variants={{ hidden: { y: "105%" }, show: { y: 0 } }}
              transition={{ duration: 1.1, ease }}
            >
              Your car is <em>ready when you are.</em>
            </motion.h2>
          </span>
          <motion.div
            className="closing-actions"
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.8, ease }}
          >
            <button type="button" className="btn btn-gold" onClick={() => open()}>
              Book a car
            </button>
            <a className="btn btn-outline" href={site.phoneHref}>
              <Phone size={16} aria-hidden />
              Call {site.phoneDisplay}
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="footer-base">
        <a href="#top" className="brand" aria-label="Back to top">
          <Logo size={34} />
          <span className="brand-name">VenzRentals</span>
        </a>
        <p>
          <MapPin size={14} aria-hidden /> {site.city}, Nigeria
        </p>
        <a href={site.snapchat} target="_blank" rel="noopener noreferrer">
          <Ghost size={14} aria-hidden /> @venzrentals on Snapchat
        </a>
        <p className="footer-copy">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
