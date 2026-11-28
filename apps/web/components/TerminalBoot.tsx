"use client";

import { useEffect, useMemo, useState } from "react";

const LINES = [
  { t: "$ whoami", d: 0 },
  { t: "aman_tyagi — full-stack developer / ai engineer", d: 400, dim: true },
  { t: "$ status --check", d: 600 },
  { t: "building production systems since 2022 ✓", d: 350, dim: true },
  { t: "$ run portfolio_os.boot()", d: 500 },
];

export function TerminalBoot() {
  const [visible, setVisible] = useState(0);
  const lines = useMemo(() => LINES, []);

  useEffect(() => {
    let total = 0;
    const timers = lines.map((l, i) => {
      total += l.d;
      return setTimeout(() => setVisible(i + 1), total);
    });
    return () => timers.forEach(clearTimeout);
  }, [lines]);

  return (
    <div
      className="max-w-md rounded-xl border px-5 py-4 font-mono text-[13px] leading-relaxed backdrop-blur-sm sm:text-sm"
      style={{ borderColor: "rgba(255,255,255,0.08)", background: "rgba(0,0,0,0.35)", color: "#e4e4e7" }}
    >
      {lines.slice(0, visible).map((l, i) => (
        <div key={i} style={{ color: l.dim ? "#71717a" : "var(--theme-accent)", opacity: 0, animation: "fadeIn 0.3s ease forwards" }}>
          {l.t}
        </div>
      ))}
      {visible < lines.length && <span className="inline-block h-4 w-2 animate-pulse align-middle" style={{ background: "var(--theme-accent)" }} />}
      <style jsx>{`
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
