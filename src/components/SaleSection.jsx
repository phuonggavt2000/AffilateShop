import { useEffect, useState } from "react";

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = Math.max(0, targetDate - now);
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      setTimeLeft({ d, h, m, s });
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);
  return timeLeft;
}

function StatBox({ label, value }) {
  return (
    <div className="bg-white rounded-xl p-2 text-center shadow">
      <div className="text-red-700 font-extrabold text-lg">
        {value.toString().padStart(2, "0")}
      </div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}

export default function SaleSection({ data, onBuyNow }) {
  const [target, setTarget] = useState(null);

  useEffect(() => {
    const STORAGE_KEY = "saleSectionCountdownTarget";
    try {
      const saved =
        typeof window !== "undefined"
          ? window.localStorage.getItem(STORAGE_KEY)
          : null;
      if (saved) {
        const savedNum = parseInt(saved, 10);
        if (!Number.isNaN(savedNum)) {
          setTarget(savedNum);
          return;
        }
      }
      const t = new Date();
      t.setDate(t.getDate() + 2);
      const nextTarget = t.getTime();
      setTarget(nextTarget);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_KEY, String(nextTarget));
      }
    } catch (error) {
      console.error("Countdown init error:", error);
      const t = new Date();
      t.setDate(t.getDate() + 2);
      setTarget(t.getTime());
    }
  }, []);

  const { d, h, m, s } = useCountdown(target ?? Date.now());

  return (
    <section className="bg-gradient-to-r from-red-700 via-red-600 to-red-700 mt-4 rounded-2xl px-4 py-6 relative overflow-hidden">
      <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-yellow-400 rounded-tr-lg"></div>
      <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-yellow-400 rounded-tl-lg"></div>
      <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-yellow-400 rounded-bl-lg"></div>
      <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-yellow-400 rounded-br-lg"></div>
      <div className="text-center font-bold text-lg text-white">
        {data.name}
      </div>
      <div className="flex items-center justify-center gap-3 mt-3">
        <span className="line-through opacity-80 text-white">{data.price}</span>
        <span className="text-yellow-300 text-2xl font-bold">
          {data.discPrice}
        </span>
        <span className="bg-yellow-400 text-red-700 text-xs font-bold px-3 py-1 rounded-full">
          {data.disc}
        </span>
      </div>
      <p className="text-center text-slate-900 mt-3 font-semibold text-white ">
        {data.desc}
      </p>
      <div className="grid grid-cols-4 gap-2 mt-2 ">
        <StatBox label="Ngày" value={d} />
        <StatBox label="Giờ" value={h} />
        <StatBox label="Phút" value={m} />
        <StatBox label="Giây" value={s} />
      </div>
      <button onClick={onBuyNow} className="w-full mt-3 text-red-700 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-extrabold py-3 rounded-full hover:shadow-xl transition-all transform hover:scale-105">
        Mua Ngay
      </button>
    </section>
  );
}
