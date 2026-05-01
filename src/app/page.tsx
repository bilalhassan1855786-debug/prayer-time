"use client";
import { useEffect, useState } from "react";
import { PrayerData, PrayerTime } from "@/types/prayer";
import PrayerCard from "@/components/PrayerCard";
import LocationBar from "@/components/LocationBar";
import NextPrayer from "@/components/NextPrayer";
import { Moon } from "lucide-react";

const PRAYERS_CONFIG = [
  { key: "Fajr", name: "Fajr", nameUrdu: "فجر", icon: "🌙" },
  { key: "Sunrise", name: "Sunrise", nameUrdu: "طلوع آفتاب", icon: "🌅" },
  { key: "Dhuhr", name: "Dhuhr", nameUrdu: "ظہر", icon: "☀️" },
  { key: "Asr", name: "Asr", nameUrdu: "عصر", icon: "🌤️" },
  { key: "Maghrib", name: "Maghrib", nameUrdu: "مغرب", icon: "🌇" },
  { key: "Isha", name: "Isha", nameUrdu: "عشاء", icon: "⭐" },
];

function getCurrentPrayer(prayers: PrayerTime[]): number {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  let activeIndex = 0;
  for (let i = 0; i < prayers.length; i++) {
    const [h, m] = prayers[i].time.split(":").map(Number);
    const prayerMinutes = h * 60 + m;
    if (currentMinutes >= prayerMinutes) activeIndex = i;
  }
  return activeIndex;
}

function getNextPrayer(prayers: PrayerTime[], activeIndex: number) {
  const next = prayers[(activeIndex + 1) % prayers.length];
  return next;
}

export default function Home() {
  const [data, setData] = useState<PrayerData | null>(null);
  const [prayers, setPrayers] = useState<PrayerTime[]>([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("Locating...");
  const [activeIndex, setActiveIndex] = useState(0);

  const fetchPrayers = async (lat: number, lon: number) => {
    setLoading(true);
    try {
      const today = new Date();
      const dd = today.getDate();
      const mm = today.getMonth() + 1;
      const yyyy = today.getFullYear();

      const res = await fetch(
        `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${lat}&longitude=${lon}&method=1`
      );
      const json = await res.json();
      const d: PrayerData = json.data;
      setData(d);

      const prayerList: PrayerTime[] = PRAYERS_CONFIG.map((p) => ({
        name: p.name,
        nameUrdu: p.nameUrdu,
        icon: p.icon,
        time: d.timings[p.key as keyof typeof d.timings].slice(0, 5),
      }));

      setPrayers(prayerList);
      const idx = getCurrentPrayer(prayerList);
      setActiveIndex(idx);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchCity = async (lat: number, lon: number) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
      );
      const json = await res.json();
      const c = json.address?.city || json.address?.town || json.address?.village || "Unknown";
      setCity(c);
    } catch {
      setCity("Pakistan");
    }
  };

  const loadData = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          fetchPrayers(latitude, longitude);
          fetchCity(latitude, longitude);
        },
        () => {
          // Default: Lahore
          fetchPrayers(31.5204, 74.3587);
          setCity("Lahore");
        }
      );
    } else {
      fetchPrayers(31.5204, 74.3587);
      setCity("Lahore");
    }
  };

  useEffect(() => {
    loadData();
    // Update active prayer every minute
    const interval = setInterval(() => {
      if (prayers.length > 0) {
        setActiveIndex(getCurrentPrayer(prayers));
      }
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const nextPrayer = prayers.length > 0 ? getNextPrayer(prayers, activeIndex) : null;

  const hijriDate = data
    ? `${data.date.hijri.date} ${data.date.hijri.month.en} ${data.date.hijri.year} AH`
    : "";

  const readableDate = data ? data.date.readable : new Date().toDateString();

  return (
    <main style={{ minHeight: "100vh", padding: "24px", maxWidth: "480px", margin: "0 auto" }}>

      {/* Background blobs */}
      <div style={{
        position: "fixed", top: "-100px", left: "-100px",
        width: "400px", height: "400px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0
      }} />
      <div style={{
        position: "fixed", bottom: "-80px", right: "-80px",
        width: "350px", height: "350px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(196,164,90,0.1) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "6px" }}>
            <Moon size={22} color="#C4A45A" />
            <h1 style={{ fontSize: "26px", fontWeight: 800, color: "white" }}>
              Prayer <span style={{
                background: "linear-gradient(135deg, #C4A45A, #F0D080)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
              }}>Times</span>
            </h1>
            <Moon size={22} color="#C4A45A" />
          </div>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)", fontFamily: "'Amiri', serif" }}>
            اَلصَّلَاةُ خَيْرٌ مِّنَ النَّوْمِ
          </p>
        </div>

        {/* Location Bar */}
        <div style={{ marginBottom: "16px" }}>
          <LocationBar
            city={city}
            date={readableDate}
            hijriDate={hijriDate}
            loading={loading}
            onRefresh={loadData}
          />
        </div>

        {/* Next Prayer Countdown */}
        {nextPrayer && !loading && (
          <div style={{ marginBottom: "16px" }}>
            <NextPrayer nextPrayer={nextPrayer.name} nextTime={nextPrayer.time} />
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: "center", padding: "40px", color: "rgba(255,255,255,0.3)" }}>
            <div style={{ fontSize: "32px", marginBottom: "12px" }}>🕌</div>
            <p style={{ fontFamily: "monospace", fontSize: "12px", letterSpacing: "2px" }}>
              LOADING PRAYER TIMES...
            </p>
          </div>
        )}

        {/* Prayer Cards */}
        {!loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {prayers.map((prayer, i) => (
              <PrayerCard
                key={prayer.name}
                prayer={prayer}
                isActive={i === activeIndex}
                index={i}
              />
            ))}
          </div>
        )}

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: "24px", paddingBottom: "16px" }}>
          <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.15)", fontFamily: "monospace" }}>
            POWERED BY ALADHAN API · AUTO LOCATION
          </p>
        </div>
      </div>
    </main>
  );
}