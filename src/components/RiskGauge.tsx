import { useEffect, useState } from "react";
import type { RiskLevel } from "@shared/scam-analysis";

const CIRCUMFERENCE = 2 * Math.PI * 46;

const palette: Record<RiskLevel, string> = {
  Low: "#48D597",
  Suspicious: "#F5C451",
  High: "#FF9500",
  Critical: "#FF6B35",
};

export function RiskGauge({ score, level }: { score: number; level: RiskLevel }) {
  const [displayScore, setDisplayScore] = useState(0);
  const color = palette[level];

  useEffect(() => {
    let current = 0;
    const target = Math.min(100, Math.max(0, score));
    const increment = Math.max(1, Math.ceil(target / 25));
    const timer = setInterval(() => {
      current = Math.min(target, current + increment);
      setDisplayScore(current);
      if (current >= target) clearInterval(timer);
    }, 18);
    return () => clearInterval(timer);
  }, [score]);

  const dashOffset = CIRCUMFERENCE * (1 - Math.min(100, Math.max(0, score)) / 100);
  const isCritical = level === "Critical";

  return (
    <div className={`relative w-36 h-36 mx-auto flex items-center justify-center ${isCritical ? "animate-pulse" : ""}`}>
      <svg width={144} height={144} viewBox="0 0 112 112" className="absolute inset-0">
        <circle cx="56" cy="56" r="46" stroke="#2C2C37" strokeWidth="9" fill="none" />
        <circle
          cx="56"
          cy="56"
          r="46"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 56 56)"
          className="transition-all duration-700 ease-out"
        />
        <circle cx="56" cy="56" r="34" stroke={color} strokeOpacity="0.18" strokeWidth="1" fill="none" />
      </svg>
      <div className="flex flex-col items-center justify-center text-center z-10">
        <span className="font-rajdhani text-4xl font-bold tracking-tight text-[#F5F5F7] leading-none">
          {displayScore}
        </span>
        <span className="font-rajdhani text-[10px] font-semibold tracking-widest text-[#A8A6B3] mt-1">
          RISK SCORE
        </span>
      </div>
    </div>
  );
}
