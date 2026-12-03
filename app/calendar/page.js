"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Calendar from "@/components/Calendar";
import DayModal from "@/components/DayModal";
import { useRequireAuth } from "@/lib/app-context";
import { key } from "@/lib/data";

export default function CalendarPage() {
  const { user, ready } = useRequireAuth();
  const [sel, setSel] = useState(() => key(new Date()));
  const [dayOpen, setDayOpen] = useState(null);
  if (!ready || !user) return null;

  return (
    <>
      <Header />
      <div className="app cal">
        <Calendar selected={sel} onSelect={(d, open) => { setSel(d); if (open) setDayOpen(d); }} />
      </div>
      {dayOpen && <DayModal date={dayOpen} onClose={() => setDayOpen(null)} />}
    </>
  );
}
