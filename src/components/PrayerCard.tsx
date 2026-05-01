"use client";
import { PrayerTime } from "@/types/prayer";

interface Props {
  prayer: PrayerTime;
  isActive: boolean;
  index: number;
}

export default function PrayerCard({ prayer, isActive, index }: Props) {
  return (
    <div
      className={isActive ? "glass-active" : "glass"}
      style={{
        borderRadius: "18px",
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        animation: `fadeUp 0.5s ease forwards`,
        animationDelay: `${index * 0.08}s`,
        opacity: 0,
        transition: "all 0.3s ease",
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        {/* Icon */}
        <div style={{
          width: "42px", height: "42px", borderRadius: "14px",
          background: isActive
            ? "linear-gradient(135deg, rgba(196,164,90,0.3), rgba(108,99,255,0.2))"
            : "rgba(255,255,255,0.05)",
          border: isActive ? "1px solid rgba(196,164,90,0.4)" : "1px solid rgba(255,255,255,0.08)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "20px",
        }}>
          {prayer.icon}
        </div>

        <div>
          <div style={{ fontWeight: 600, fontSize: "15px", color: isActive ? "white" : "rgba(255,255,255,0.8)" }}>
            {prayer.name}
          </div>
          <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", fontFamily: "'Amiri', serif" }}>
            {prayer.nameUrdu}
          </div>
        </div>
      </div>

      <div style={{ textAlign: "right" }}>
        <div style={{
          fontSize: "20px", fontWeight: 700, fontFamily: "monospace",
          background: isActive
            ? "linear-gradient(135deg, #C4A45A, #F0D080)"
            : "none",
          WebkitBackgroundClip: isActive ? "text" : "unset",
          WebkitTextFillColor: isActive ? "transparent" : "rgba(255,255,255,0.9)",
          color: isActive ? "transparent" : "rgba(255,255,255,0.9)",
        }}>
          {prayer.time}
        </div>
        {isActive && (
          <div style={{
            fontSize: "9px", color: "#C4A45A", fontFamily: "monospace",
            letterSpacing: "1px", marginTop: "2px"
          }}>
            ● CURRENT
          </div>
        )}
      </div>
    </div>
  );
}