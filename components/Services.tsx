"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import { img, services } from "@/lib/site";
import SectionHead from "./SectionHead";

const ease = [0.22, 1, 0.36, 1] as const;

type Service = (typeof services)[number];

function Item({
  service,
  index,
  active,
  onActive,
}: {
  service: Service;
  index: number;
  active: boolean;
  onActive: (index: number) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // Counts as active while it crosses the middle band of the screen.
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <li ref={ref} className="service" data-active={active}>
      <img
        className="service-inline"
        src={img(service.image, 900)}
        alt=""
        loading="lazy"
        style={{ objectPosition: service.focus }}
      />
      <span className="service-no">{String(index + 1).padStart(2, "0")}</span>
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      <ul>
        {service.points.map((point) => (
          <li key={point}>
            <Check size={15} aria-hidden /> {point}
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section id="services" className="section">
      <SectionHead
        eyebrow="Services"
        title={
          <>
            One fleet, <em>every occasion.</em>
          </>
        }
      />

      <div className="services">
        <div className="services-stage" aria-hidden>
          <div className="services-frame">
            <AnimatePresence initial={false}>
              <motion.img
                key={current.title}
                src={img(current.image, 1200)}
                alt=""
                style={{ objectPosition: current.focus }}
                initial={{ opacity: 0, scale: 1.12, clipPath: "inset(100% 0% 0% 0%)" }}
                animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease }}
              />
            </AnimatePresence>
            <span className="services-count">
              {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <ul className="services-list">
          {services.map((service, i) => (
            <Item
              key={service.title}
              service={service}
              index={i}
              active={i === active}
              onActive={setActive}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
