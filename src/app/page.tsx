"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { LiquidGlassGate } from "@/components/stage0/LiquidGlassGate";

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);

  const enterStudio = useCallback(() => setHasEntered(true), []);
  const replayIntro = () => setHasEntered(false);

  return (
    <main className="min-h-dvh">
      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <LiquidGlassGate key="gate" onEnter={enterStudio} />
        ) : (
          <motion.section
            key="stage-one"
            className="relative grid min-h-dvh place-items-center overflow-hidden bg-[#eef0ec] text-[#10130f]"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.65, delay: 0.12 } }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute left-6 top-6 font-mono text-[10px] uppercase tracking-[0.24em] text-black/45">
              Stage 01 / Studio Canvas
            </div>
            <div className="text-center">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-black/40">
                Gaurav Vishwakarma
              </p>
              <h1 className="text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-none tracking-[-0.075em]">
                Hello, world.
              </h1>
              <p className="mt-5 text-base text-black/55">The interactive studio canvas arrives next.</p>
            </div>
            <button
              type="button"
              onClick={replayIntro}
              className="absolute bottom-6 right-6 flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] shadow-sm backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Intro
            </button>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
