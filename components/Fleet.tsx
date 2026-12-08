"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Fuel, Gauge, MessageCircle, Users } from "lucide-react";
import { categories, categoryOf, cars, naira, photo, site, type Category } from "@/lib/site";
import { useBooking } from "./Booking";
import SectionHead from "./SectionHead";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Fleet() {
  const { open } = useBooking();
  const [filter, setFilter] = useState<Category>("All");
  const shown = cars.filter((car) => filter === "All" || categoryOf(car) === filter);

  const ask = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${site.name}, I am looking for a car that is not on your website.`
  )}`;

  return (
    <section id="fleet" className="section">
      <SectionHead
        eyebrow="The fleet"
        title={
          <>
            Choose your <em>drive.</em>
          </>
        }
        text="Every car is cleaned, checked and fuelled before it reaches you."
      >
        <div className="tabs" role="tablist" aria-label="Filter the fleet">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              onClick={() => setFilter(item)}
            >
              {filter === item && (
                <motion.span
                  layoutId="tab-pill"
                  className="tab-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <b>{item === "All" ? "All cars" : `${item}s`}</b>
            </button>
          ))}
        </div>
      </SectionHead>

      <motion.ul className="fleet" layout>
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((car, i) => (
            <motion.li
              key={car.id}
              className="car"
              layout
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease }}
            >
              <button
                type="button"
                className="car-shot"
                onClick={() => open(car.id)}
                aria-label={`Book the ${car.name}`}
              >
                <motion.img
                  src={photo(car, 900)}
                  alt={`${car.name} for rent in Abuja`}
                  loading="lazy"
                  style={{ objectPosition: car.focus }}
                  initial={{ scale: 1.25 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.4, ease }}
                />
                <span className="car-kind">{car.kind}</span>
              </button>

              <div className="car-row">
                <h3>{car.name}</h3>
                <p className="car-rate">
                  <strong>{naira(car.rate)}</strong>
                  <span>per day</span>
                </p>
              </div>

              <p className="car-tagline">{car.tagline}</p>

              <ul className="car-specs">
                <li>
                  <Users size={15} aria-hidden /> {car.seats} seats
                </li>
                <li>
                  <Gauge size={15} aria-hidden /> {car.gearbox}
                </li>
                <li>
                  <Fuel size={15} aria-hidden /> {car.fuel}
                </li>
              </ul>

              <button type="button" className="btn btn-outline btn-block" onClick={() => open(car.id)}>
                Book this car
                <ArrowUpRight size={16} aria-hidden />
              </button>
            </motion.li>
          ))}

          <motion.li
            key="ask"
            className="car car-ask"
            layout
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="eyebrow">Something else in mind?</p>
            <h3>Tell us the car you want and we will do our best to find it.</h3>
            <a className="btn btn-gold" href={ask} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} aria-hidden />
              Ask on WhatsApp
            </a>
          </motion.li>
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
