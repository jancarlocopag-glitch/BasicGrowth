"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Anatomy from "@/components/Anatomy";
import Calendar from "@/components/Calendar";
import MuscleModal from "@/components/MuscleModal";
import DayModal from "@/components/DayModal";
import TodayWorkout from "@/components/TodayWorkout";
import { useRequireAuth } from "@/lib/app-context";
import { key } from "@/lib/data";

export default function Home() {
  const { user, ready } = useRequireAuth();
  const [sel, setSel] = useState(() => key(new Date()));
  const [muscle, setMuscle] = useState(null);
  const [hi, setHi] = useState(null);
  const [dayOpen, setDayOpen] = useState(null);
  if (!ready || !user) return null;

  return (
    <>
      <Header />
      <div className="app">
        <section className="left">
          <h2 style={{ marginTop: 4 }}>Pick a muscle group</h2>
          <p className="sub">Tap a highlighted area to see what to train.</p>
          <TodayWorkout />
          <Anatomy selected={hi} onPick={(m) => { setHi(m); setMuscle(m); }} />
        </section>
        <Calendar selected={sel} onSelect={(d, open) => { setSel(d); if (open) setDayOpen(d); }} />
      </div>
      {muscle && <MuscleModal muscle={muscle} date={sel} onClose={() => setMuscle(null)} />}
      {dayOpen && <DayModal date={dayOpen} onClose={() => setDayOpen(null)} />}
    </>
  );
}