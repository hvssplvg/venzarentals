"use client";

import { MotionConfig } from "framer-motion";
import { BookingProvider } from "./Booking";
import Header from "./Header";
import Hero from "./Hero";
import Promises from "./Promises";
import Fleet from "./Fleet";
import Marquee from "./Marquee";
import Services from "./Services";
import Steps from "./Steps";
import Faq from "./Faq";
import Footer from "./Footer";
import MobileBar from "./MobileBar";

export default function Site() {
  return (
    // reducedMotion="user" switches off movement for anyone who has
    // asked their device for less motion.
    <MotionConfig reducedMotion="user">
      <BookingProvider>
        <Header />
        <main>
          <Hero />
          <Promises />
          <Fleet />
          <Marquee />
          <Services />
          <Steps />
          <Faq />
        </main>
        <Footer />
        <MobileBar />
      </BookingProvider>
    </MotionConfig>
  );
}
