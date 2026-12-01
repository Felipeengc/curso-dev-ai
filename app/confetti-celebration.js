"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function ConfettiCelebration() {
  const [size, setSize] = useState(null);
  const [complete, setComplete] = useState(false);
  useEffect(() => {
    if (complete) return;
    const updateSize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [complete]);
  return (
    !complete &&
    size && (
      <Confetti
        {...size}
        recycle={false}
        numberOfPieces={180}
        onConfettiComplete={() => setComplete(true)}
        colors={["#b7fa64", "#ffffff", "#7ca9ff", "#f5d66b"]}
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 10,
        }}
      />
    )
  );
}
