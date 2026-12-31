"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GraduationCap, Hourglass } from "lucide-react";

export function CountdownWidget() {
  const [year, setYear] = useState(2027);
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const now = new Date();
    let targetYear = now.getFullYear();
    let targetDate = new Date(`${targetYear}-06-25T07:30:00+07:00`);
    if (now >= targetDate) {
      targetYear += 1;
      targetDate = new Date(`${targetYear}-06-25T07:30:00+07:00`);
    }
    setYear(targetYear);

    const tick = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0"),
        hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
        minutes: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0"),
        seconds: String(Math.floor((diff / 1000) % 60)).padStart(2, "0"),
      });
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#0d47a1] via-[#1565c0] to-[#1976d2] p-5 text-white shadow-md">
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
      <h3 className="mb-2 flex items-center gap-2 border-b border-white/25 pb-2.5 text-sm font-extrabold uppercase tracking-wide">
        <Hourglass className="h-4 w-4" /> Đếm ngược thi THPT {year}
      </h3>
      <p className="mb-3 text-xs text-white/90">
        Dự kiến khai mạc sáng <strong>25/06</strong>. Chúc các sĩ tử ôn tập thật tốt!
      </p>
      <div className="mb-3 grid grid-cols-4 gap-2 text-center">
        {[
          { label: "Ngày", val: timeLeft.days },
          { label: "Giờ", val: timeLeft.hours },
          { label: "Phút", val: timeLeft.minutes },
          { label: "Giây", val: timeLeft.seconds },
        ].map((box) => (
          <div
            key={box.label}
            className="rounded-lg border border-white/20 bg-white/15 py-2 backdrop-blur-sm"
          >
            <div className="text-xl font-extrabold tabular-nums leading-tight">{box.val}</div>
            <div className="text-[10px] uppercase tracking-wider text-white/80">{box.label}</div>
          </div>
        ))}
      </div>
      <Link
        href="/chuyen-muc/tuyen-sinh"
        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-[#0d47a1] transition hover:bg-amber-300"
      >
        <GraduationCap className="h-4 w-4" /> Xem tin tuyển sinh mới nhất
      </Link>
    </div>
  );
}
