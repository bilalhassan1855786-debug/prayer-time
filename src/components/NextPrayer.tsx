"use client";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";

interface Props {
  nextPrayer: string;
  nextTime: string;
}

export default function NextPrayer({ nextPrayer, nextTime }: Props) {
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const [hourStr, minStr] = nextTime.split(":");
      const target = new Date();
      target.setHours(parseInt(hourStr), parseInt(minStr), 0, 0);
      if (target < now) target.setDate(target.getDate() + 1);

      const diff = target.getTime() - now.getTime();
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setCountdown(`${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`);
    };
    calc();
    const interval = setInterval(calc, 1000);
    return () => clearInterval(interval);
  }, [nextTime]);

  return (
    <div className="glass-gold rounded-2xl p-5 prayer-active text-center">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "8px" }}>
        <Bell size={14} color="#C4A45A" />
        <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", fontFamily: "monospace", letterSpacing: "2px" }}>
          NEXT PRAYER
        </span>
      </div>

      <div style={{
        fontSize: "22px", fontWeight: 700, color: "white", marginBottom: "4px"
      }}>
        {nextPrayer}
      </div>

      <div style={{
        fontSize: "36px", fontWeight: 800, fontFamily: "monospace", letterSpacing: "4px",
        background: "linear-gradient(135deg, #C4A45A, #F0D080)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        animation: "countdown 1s ease-in-out infinite"
      }}>
        {countdown}
      </div>

      <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", marginTop: "6px" }}>
        at {nextTime}
      </div>
    </div>
  );
}