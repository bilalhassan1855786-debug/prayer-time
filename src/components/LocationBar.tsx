"use client";
import { MapPin, RefreshCw, Wifi } from "lucide-react";

interface Props {
  city: string;
  date: string;
  hijriDate: string;
  loading: boolean;
  onRefresh: () => void;
}

export default function LocationBar({ city, date, hijriDate, loading, onRefresh }: Props) {
  return (
    <div className="glass rounded-2xl px-5 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div style={{
          width: "38px", height: "38px", borderRadius: "12px",
          background: "linear-gradient(135deg, rgba(196,164,90,0.2), rgba(108,99,255,0.2))",
          border: "1px solid rgba(196,164,90,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <MapPin size={16} color="#C4A45A" />
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: "15px", color: "white" }}>{city}</div>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>
            {date}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div style={{ textAlign: "right" }}>
          <div style={{
            fontSize: "13px", fontFamily: "'Amiri', serif",
            background: "linear-gradient(135deg, #C4A45A, #F0D080)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            {hijriDate}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", justifyContent: "flex-end", marginTop: "2px" }}>
            <Wifi size={9} color="#4ade80" />
            <span style={{ fontSize: "9px", color: "#4ade80", fontFamily: "monospace" }}>LIVE</span>
          </div>
        </div>
        <button
          onClick={onRefresh}
          style={{
            width: "32px", height: "32px", borderRadius: "10px",
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "rgba(255,255,255,0.4)",
            transition: "all 0.3s ease",
          }}
        >
          <RefreshCw size={13} style={{ animation: loading ? "spin-slow 1s linear infinite" : "none" }} />
        </button>
      </div>
    </div>
  );
}