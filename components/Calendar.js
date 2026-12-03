"use client";
import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { key, nice } from "@/lib/data";

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// onSelect(dateKey, openWindow)
export default function Calendar({ selected, onSelect }) {
  const { sched } = useApp();
  const now = new Date();
  const [view, setView] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
  const start = new Date(view);
  start.setDate(1 - view.getDay());
  const cells = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    if (i >= 35 && d.getMonth() !== view.getMonth()) break;
    cells.push(d);
  }
  const go = (n) => setView(new Date(view.getFullYear(), view.getMonth() + n, 1));

  return (
    <section className="right">
      <div className="head">
        <h2>{view.toLocaleDateString("en", { month: "long", year: "numeric" })}</h2>
        <div className="cnav">
          <button className="btn ghost" onClick={() => go(-1)} aria-label="Previous month">‹</button>
          <button className="btn ghost" onClick={() => { setView(new Date(now.getFullYear(), now.getMonth(), 1)); onSelect(key(now), false); }}>Today</button>
          <button className="btn ghost" onClick={() => go(1)} aria-label="Next month">›</button>
        </div>
      </div>
      <div className="dow">{DOW.map((d) => <div key={d}>{d}</div>)}</div>
      <div className="grid">
        {cells.map((d) => {
          const k = key(d);
          const s = sched[k];
          const cls = ["day", d.getMonth() !== view.getMonth() && "out", k === key(now) && "today", k === selected && "sel", s?.rest && "rest"].filter(Boolean).join(" ");
          return (
            <button key={k} className={cls} onClick={() => onSelect(k, true)} aria-label={nice(k)}>
              <b style={{ fontWeight: 500, fontSize: 13 }}>{d.getDate()}</b>
              {s?.rest ? <small>Rest day</small> : s?.items?.length ? (
                <>
                  <div className="dots">{s.items.slice(0, 6).map((x, i) => <i key={i} className={x.done ? "ok" : ""} />)}</div>
                  <small>{s.items.filter((x) => x.done).length}/{s.items.length} done</small>
                </>
              ) : null}
            </button>
          );
        })}
      </div>
      <p className="tip">Click a day to plan it, add workouts or mark it as a rest day. Selected day: <b>{nice(selected)}</b></p>
    </section>
  );
}
