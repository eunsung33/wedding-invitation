"use client";

import { useEffect, useState } from "react";
import { config } from "@/lib/wedding-config";

function getTimeLeft(targetDate: string) {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}

export default function CountdownTimer() {
  // null로 초기화해서 서버 렌더링 시 Date.now() 호출을 막음 → hydration mismatch 방지
  const [timeLeft, setTimeLeft] = useState<ReturnType<typeof getTimeLeft> | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(config.date.iso));
    const timer = setInterval(() => setTimeLeft(getTimeLeft(config.date.iso)), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "DAYS", value: timeLeft?.days ?? "--" },
    { label: "HOURS", value: timeLeft?.hours ?? "--" },
    { label: "MIN", value: timeLeft?.minutes ?? "--" },
    { label: "SEC", value: timeLeft?.seconds ?? "--" },
  ];

  return (
    <section
      className="px-8 py-14 text-center"
      style={{ borderTop: "1px solid var(--border)", backgroundColor: "white" }}
    >
      <p
        className="text-xs tracking-widest mb-8"
        style={{ letterSpacing: "0.3em", color: "var(--text-secondary)" }}
      >
        D-DAY
      </p>

      <div className="flex justify-center gap-3">
        {units.map(({ label, value }) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <div
              className="w-16 h-16 flex items-center justify-center rounded"
              style={{ border: "1px solid var(--border)" }}
            >
              <span
                className="text-2xl font-light tabular-nums"
                style={{ color: "var(--text-primary)" }}
              >
                {typeof value === "number" ? String(value).padStart(2, "0") : value}
              </span>
            </div>
            <span
              className="text-xs tracking-widest"
              style={{ color: "var(--text-secondary)", fontSize: "10px", letterSpacing: "0.15em" }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
