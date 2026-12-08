"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { cars, heroImage, img, site } from "@/lib/site";
import { useBooking } from "./Booking";
import Dropdown from "./Dropdown";

const ease = [0.22, 1, 0.36, 1] as const;

const headline = [
  ["Drive", "the", "best"],
  ["of", "Abuja."],
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { carId, setCarId, start, end, today, setStart, setEnd, open } = useBooking();

  // The photo drifts and zooms while the text lifts away as you scroll.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  let word = 0;

  return (
    <section id="top" ref={ref} className="hero">
      <motion.div className="hero-media" style={{ y: imageY, scale: imageScale }} aria-hidden>
        <motion.img
          src={img(heroImage, 2000)}
          srcSet={`${img(heroImage, 1000)} 1000w, ${img(heroImage, 2000)} 2000w, ${img(heroImage, 2800)} 2800w`}
          sizes="100vw"
          alt=""
          initial={{ scale: 1.18, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease }}
        />
      </motion.div>
      <div className="hero-shade" aria-hidden />

      <motion.div className="hero-copy" style={{ y: copyY, opacity: copyOpacity }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
        >
          <span className="eyebrow-line" />
          {site.tagline}
        </motion.p>

        <h1 className="hero-title" aria-label="Drive the best of Abuja.">
          {headline.map((row, r) => (
            <span className="hero-row" key={r} aria-hidden>
              {row.map((text) => {
                const delay = 0.4 + word++ * 0.09;
                return (
                  <span className="mask" key={text}>
                    <motion.span
                      className={text === "Abuja." ? "gold" : undefined}
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 1, delay, ease }}
                    >
                      {text}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95, ease }}
        >
          Executive saloons and luxury SUVs, self drive or with a chauffeur, delivered wherever you
          are in the city.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease }}
        >
          <a className="btn btn-outline" href="#fleet">
            View the fleet
            <ArrowDown size={16} aria-hidden />
          </a>
        </motion.div>
      </motion.div>

      <motion.form
        className="quick"
        onSubmit={(event) => {
          event.preventDefault();
          open();
        }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.15, ease }}
        aria-label="Quick booking"
      >
        <label className="quick-field">
          <span>Car</span>
          <Dropdown
            value={carId}
            onChange={setCarId}
            ariaLabel="Car"
            options={cars.map((car) => ({ value: car.id, label: car.name }))}
          />
        </label>
        <label className="quick-field">
          <span>Pickup date</span>
          <input type="date" value={start} min={today} onChange={(e) => setStart(e.target.value)} />
        </label>
        <label className="quick-field">
          <span>Return date</span>
          <input type="date" value={end} min={start || today} onChange={(e) => setEnd(e.target.value)} />
        </label>
        <button type="submit" className="btn btn-gold">
          Continue booking
          <ArrowRight size={17} aria-hidden />
        </button>
      </motion.form>
    </section>
  );
}
