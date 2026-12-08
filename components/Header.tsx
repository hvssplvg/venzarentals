"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";
import { useBooking } from "./Booking";
import Logo from "./Logo";

const links = [
  { href: "#fleet", label: "Fleet" },
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#faq", label: "Questions" },
  { href: "#contact", label: "Contact" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const { open } = useBooking();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  return (
    <>
      <motion.header
        className="header"
        data-solid={solid || menu}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease }}
      >
        <a href="#top" className="brand" aria-label={`${site.name} home`}>
          <Logo />
          <span className="brand-name">VenzRentals</span>
        </a>

        <nav className="nav" aria-label="Main">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-phone" href={site.phoneHref}>
            <Phone size={15} aria-hidden />
            <span>{site.phoneDisplay}</span>
          </a>
          <button type="button" className="btn btn-gold btn-small" onClick={() => open()}>
            Book now
          </button>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenu((value) => !value)}
            aria-expanded={menu}
            aria-label={menu ? "Close menu" : "Open menu"}
          >
            {menu ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>

        <motion.span className="progress" style={{ scaleX: progress }} aria-hidden />
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.nav
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMenu(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 + i * 0.06, ease }}
              >
                {link.label}
              </motion.a>
            ))}
            <a className="mobile-menu-phone" href={site.phoneHref}>
              <Phone size={16} aria-hidden /> {site.phoneDisplay}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
