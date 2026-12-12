"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { RefractionFilter } from "./RefractionFilter";
import { WelcomeCheckerboardGrid } from "./WelcomeCheckerboardGrid";

type LiquidGlassGateProps = {
  onEnter: () => void;
};

const MAGNIFICATION = 1.45;

export function LiquidGlassGate({ onEnter }: LiquidGlassGateProps) {
  const lensX = useMotionValue(0);
  const lensY = useMotionValue(0);
  const springX = useSpring(lensX, { stiffness: 220, damping: 26 });
  const springY = useSpring(lensY, { stiffness: 220, damping: 26 });
  const imageX = useTransform(springX, (value) => value * -MAGNIFICATION);
  const imageY = useTransform(springY, (value) => value * -MAGNIFICATION);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const trackPointer = (event: PointerEvent) => {
      lensX.set(event.clientX - window.innerWidth / 2);
      lensY.set(event.clientY - window.innerHeight / 2);
    };

    if (finePointer.matches) {
      window.addEventListener("pointermove", trackPointer, { passive: true });
    } else {
      const animate = (time: number) => {
        const t = time * 0.00055;
        lensX.set(Math.sin(t) * Math.min(window.innerWidth * 0.24, 220));
        lensY.set(Math.sin(t * 2) * Math.min(window.innerHeight * 0.11, 84));
        frameRef.current = window.requestAnimationFrame(animate);
      };
      frameRef.current = window.requestAnimationFrame(animate);
    }

    const enterOnKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Enter") onEnter();
    };
    window.addEventListener("keydown", enterOnKeyboard);

    return () => {
      window.removeEventListener("pointermove", trackPointer);
      window.removeEventListener("keydown", enterOnKeyboard);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, [lensX, lensY, onEnter]);

  return (
    <motion.section
      className="liquid-gate fixed inset-0 z-50 overflow-hidden"
      initial={{ y: "0%" }}
      exit={{
        y: "-100%",
        boxShadow: "0 25px 50px rgba(0, 0, 0, 0.6)",
        transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
      }}
      aria-label="Welcome to Gaurav Vishwakarma's portfolio"
    >
      <RefractionFilter />
      <WelcomeCheckerboardGrid />

      <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
        <motion.div
          className="liquid-lens"
          style={{ x: springX, y: springY }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          <div className="lens-viewport">
            <WelcomeCheckerboardGrid
              className="welcome-grid-magnified"
              style={{ x: imageX, y: imageY, scale: MAGNIFICATION }}
            />
          </div>
          <span className="lens-rim" />
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={onEnter}
        className="enter-button absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 rounded-full px-8 py-4 font-mono text-sm font-black uppercase tracking-[0.2em] transition"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        ENTER <span aria-hidden="true">↵</span>
      </motion.button>
    </motion.section>
  );
}
