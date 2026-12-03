"use client";
import Header from "@/components/Header";
import { useRequireAuth } from "@/lib/app-context";
import { D, key, nice } from "@/lib/data";

export default function Profile() {
  const { user, ready, sched } = useRequireAuth();
  if (!ready || !user) return null;

  const rows = Object.keys(sched).sort().reverse().flatMap((k) =>
    (sched[k].items || []).filter((x) => x.done).map((x) => ({ k, x }))
  );
  const wk = new Date();
  wk.setDate(wk.getDate() - 6);
  const stats = [
    ["Workouts completed", rows.length],
    ["Active days", new Set(rows.map((r) => r.k)).size],
    ["Last 7 days", rows.filter((r) => r.k >= key(wk)).length],
  ];

  return (
    <>
      <Header />
      <section className="about" style={{ maxWidth: 760 }}>
        <h2>{user.displayName || "Your profile"}</h2>
        <p style={{ color: "var(--mut)", margin: 0 }}>{user.email}</p>
        <div className="stats">
          {stats.map(([label, n]) => (
            <div className="stat" key={label}><b>{n}</b><span>{label}</span></div>
          ))}
        </div>
        <h3 style={{ margin: 0 }}>Completed workouts</h3>
        {rows.length === 0 && <p className="sub">Nothing completed yet. Tick a workout on its day in the calendar once you finish it.</p>}
        {rows.map((r, i) => (
          <div key={i}>
            {(i === 0 || rows[i - 1].k !== r.k) && <h4 className="pd">{nice(r.k)}</h4>}
            <div className="item">
              <div>{r.x.e}<br /><small>{D[r.x.m].n} · {r.x.s} sets × {r.x.r}</small></div>
              <span style={{ color: "var(--g)" }}>✓</span>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
