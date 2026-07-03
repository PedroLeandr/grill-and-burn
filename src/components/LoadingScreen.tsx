"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const DURATION = 2000;
const ENTER = 600;
const EXIT = 500;

export default function LoadingScreen() {
  const [phase, setPhase] = useState<"entering" | "loading" | "exiting" | "done">(
    "entering"
  );

  useEffect(() => {
    const enterFrame = requestAnimationFrame(() => setPhase("loading"));
    const exitTimer = setTimeout(() => setPhase("exiting"), DURATION);
    const doneTimer = setTimeout(() => setPhase("done"), DURATION + EXIT);
    return () => {
      cancelAnimationFrame(enterFrame);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const visible = phase === "loading";

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-deep transition-opacity ${
        phase === "exiting"
          ? "duration-500 opacity-0 pointer-events-none"
          : `duration-[600ms] ${visible ? "opacity-100" : "opacity-0"}`
      }`}
    >
      <div
        className={`flex flex-col items-center transition-all ease-out ${
          phase === "exiting"
            ? "duration-500 scale-95 -translate-y-1"
            : `duration-[600ms] ${
                visible ? "scale-100 translate-y-0" : "scale-90 translate-y-2"
              }`
        }`}
      >
        <div className="relative mb-8">
          <div className="absolute inset-0 blur-2xl bg-brand/20 rounded-full scale-110" />
          <Image
            src="/logo.png"
            alt="Grill and Bun"
            width={96}
            height={96}
            priority
            className="relative animate-pulse"
          />
        </div>

        <div className="w-40 h-[2px] bg-edge overflow-hidden rounded-full">
          <div
            className="h-full bg-brand"
            style={{
              animation: visible
                ? `loading-bar ${DURATION - ENTER}ms linear forwards`
                : "none",
            }}
          />
        </div>
      </div>
    </div>
  );
}
