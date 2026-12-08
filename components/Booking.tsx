"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MessageCircle, Phone, X } from "lucide-react";
import { CHAUFFEUR_PER_DAY, cars, extras, naira, photo, pickupPoints, site } from "@/lib/site";
import { addDays, daysBetween, iso, pretty } from "@/lib/dates";
import Dropdown from "./Dropdown";

type BookingState = {
  carId: string;
  start: string;
  end: string;
  today: string;
  setCarId: (id: string) => void;
  setStart: (value: string) => void;
  setEnd: (value: string) => void;
  open: (carId?: string) => void;
};

const BookingContext = createContext<BookingState | null>(null);

export const useBooking = () => {
  const value = useContext(BookingContext);
  if (!value) throw new Error("useBooking must be used inside BookingProvider");
  return value;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [carId, setCarId] = useState(cars[0].id);
  const [start, setStartValue] = useState("");
  const [end, setEnd] = useState("");
  const [today, setToday] = useState("");

  // Dates are filled in after mount so server and browser markup match.
  useEffect(() => {
    const now = iso(new Date());
    setToday(now);
    setStartValue(addDays(now, 1));
    setEnd(addDays(now, 3));
  }, []);

  const setStart = useCallback(
    (value: string) => {
      setStartValue(value);
      if (end && value >= end) setEnd(addDays(value, 1));
    },
    [end]
  );

  const open = useCallback((id?: string) => {
    if (id) setCarId(id);
    setIsOpen(true);
  }, []);

  const value = useMemo(
    () => ({ carId, start, end, today, setCarId, setStart, setEnd, open }),
    [carId, start, end, today, setStart, open]
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
      <AnimatePresence>{isOpen && <BookingPage onClose={() => setIsOpen(false)} />}</AnimatePresence>
    </BookingContext.Provider>
  );
}

function BookingPage({ onClose }: { onClose: () => void }) {
  const { carId, setCarId, start, end, today, setStart, setEnd } = useBooking();
  const [chauffeur, setChauffeur] = useState(true);
  const [place, setPlace] = useState(pickupPoints[0]);
  const [picked, setPicked] = useState<string[]>([]);
  const [name, setName] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);

  const car = cars.find((item) => item.id === carId) ?? cars[0];
  const days = daysBetween(start, end);
  const chosen = extras.filter((item) => picked.includes(item.id));
  const total =
    days * (car.rate + (chauffeur ? CHAUFFEUR_PER_DAY : 0)) +
    chosen.reduce((sum, item) => sum + item.price, 0);

  // Lock the page behind the drawer, close on Escape, focus the close button.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const toggle = (id: string) =>
    setPicked((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  const message = [
    `Hello ${site.name}, I would like to book the ${car.name}.`,
    name ? `Name: ${name}` : "",
    `Pickup: ${pretty(start)}`,
    `Return: ${pretty(end)} (${days} ${days === 1 ? "day" : "days"})`,
    `Service: ${chauffeur ? "With chauffeur" : "Self drive"}`,
    `Location: ${place}`,
    chosen.length ? `Extras: ${chosen.map((item) => item.label).join(", ")}` : "",
    `Estimate: ${naira(total)}`,
  ]
    .filter(Boolean)
    .join("\n");

  const href = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="drawer-root" role="dialog" aria-modal="true" aria-label="Book a car">
      <motion.div
        className="drawer-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      />
      <motion.form
        className="drawer"
        onSubmit={(event) => event.preventDefault()}
        initial={{ opacity: 0, y: 48, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.98 }}
        transition={{ duration: 0.5, ease }}
      >
        <div className="drawer-head">
          <div>
            <p className="eyebrow">Your booking</p>
            <h2>Reserve your car</h2>
          </div>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Close booking">
            <X size={20} aria-hidden />
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-car">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={car.id}
                src={photo(car, 900)}
                alt={car.name}
                style={{ objectPosition: "center 38%" }}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease }}
              />
            </AnimatePresence>
            <span>
              {naira(car.rate)} <small>per day</small>
            </span>
          </div>

          <div className="field">
            <span>Choose your car</span>
            <ul className="page-cars" role="listbox" aria-label="Choose your car">
              {cars.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={item.id === carId}
                    className="page-car"
                    onClick={() => setCarId(item.id)}
                  >
                    <img src={photo(item, 300)} alt={item.name} style={{ objectPosition: item.focus }} />
                    <b>{item.name}</b>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="field-row">
            <label className="field">
              <span>Pickup date</span>
              <input type="date" value={start} min={today} onChange={(e) => setStart(e.target.value)} />
            </label>
            <label className="field">
              <span>Return date</span>
              <input type="date" value={end} min={start || today} onChange={(e) => setEnd(e.target.value)} />
            </label>
          </div>

          <fieldset className="field">
            <legend>Service</legend>
            <div className="segment">
              {[
                { label: "With chauffeur", value: true },
                { label: "Self drive", value: false },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={chauffeur === option.value}
                  onClick={() => setChauffeur(option.value)}
                >
                  {chauffeur === option.value && (
                    <motion.span
                      layoutId="segment-pill"
                      className="segment-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <b>{option.label}</b>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <span>Pickup point</span>
            <Dropdown
              value={place}
              onChange={setPlace}
              ariaLabel="Pickup point"
              options={pickupPoints.map((point) => ({ value: point, label: point }))}
            />
          </div>

          <fieldset className="field">
            <legend>Extras</legend>
            <ul className="extras">
              {extras.map((item) => {
                const on = picked.includes(item.id);
                return (
                  <li key={item.id}>
                    <label>
                      <input type="checkbox" checked={on} onChange={() => toggle(item.id)} />
                      <span className="box" aria-hidden>
                        {on && <Check size={13} strokeWidth={3} />}
                      </span>
                      <span className="extra-label">{item.label}</span>
                      <span className="extra-price">{naira(item.price)}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>

          <label className="field">
            <span>Your name (optional)</span>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
        </div>

        <div className="drawer-foot">
          <div className="total">
            <span>
              {days} {days === 1 ? "day" : "days"} estimate
            </span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.strong
                key={total}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {naira(total)}
              </motion.strong>
            </AnimatePresence>
          </div>
          <a className="btn btn-gold btn-block" href={href} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden />
            Send request on WhatsApp
          </a>
          <a className="drawer-call" href={site.phoneHref}>
            <Phone size={14} aria-hidden />
            Or call {site.phoneDisplay}
          </a>
          <p className="note">No payment online. We confirm availability by message.</p>
        </div>
      </motion.form>
    </div>
  );
}
