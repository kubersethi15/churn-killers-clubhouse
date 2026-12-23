import { useEffect, useState } from "react";
import { ArrowUpRight, Sparkle } from "lucide-react";
import { Link } from "react-router-dom";
import "./holiday.css";

const starts = Date.parse("2026-12-23T00:00:00+11:00");
const ends = Date.parse("2026-12-31T00:00:00+11:00");
export const holidayActive = (now: number) => now >= starts && now < ends;

export function useHoliday() {
  const [active, setActive] = useState(() => holidayActive(Date.now()));
  useEffect(() => {
    let timer: number | undefined;
    function refresh() {
      window.clearTimeout(timer);
      const now = Date.now();
      setActive(holidayActive(now));
      if (now < ends) {
        const next = now < starts ? starts : ends;
        timer = window.setTimeout(refresh, Math.min(next - now, 2_147_483_647));
      }
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return active;
}

export function Ornaments() {
  return (
    <div className="cid-baubles" aria-hidden="true">
      <span className="cid-ball cid-gold" />
      <span className="cid-ball cid-berry"><Sparkle fill="currentColor" strokeWidth={0.6} /></span>
      <span className="cid-ball cid-ivory" />
      <Sparkle className="cid-star-a" fill="currentColor" />
      <Sparkle className="cid-star-b" fill="currentColor" />
      <Sparkle className="cid-star-c" fill="currentColor" />
    </div>
  );
}

export function HolidayGreeting() {
  return (
    <div className="cid-greeting">
      <Ornaments />
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.19em] text-[#ffda90]">A note from Kuber</p>
      <h1 className="font-serif font-black">Happy <em className="block">holidays.</em></h1>
      <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#fff5dd] md:text-xl">
        To everyone taking a break, I hope you get a proper one.
        And if you’re covering the inbox, thank you.
      </p>
      <Link className="mt-6 inline-flex items-center gap-2 border-b border-[#ffda90] pb-1 font-bold text-[#ffda90] hover:text-white" to="/newsletter/holiday-reply-test">
        Read the Christmas issue <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
    </div>
  );
}
