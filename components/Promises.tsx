"use client";

import { motion } from "framer-motion";
import { MapPin, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { promises } from "@/lib/site";

const icons = [MapPin, UserRound, Sparkles, ShieldCheck];
const ease = [0.22, 1, 0.36, 1] as const;

export default function Promises() {
  return (
    <section className="promises" aria-label="Why VenzRentals">
      {promises.map((item, i) => {
        const Icon = icons[i];
        return (
          <motion.div
            key={item.title}
            className="promise"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: i * 0.1, ease }}
          >
            <Icon size={22} aria-hidden />
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </motion.div>
        );
      })}
    </section>
  );
}
