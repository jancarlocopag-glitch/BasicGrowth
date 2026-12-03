"use client";
import { D, key } from "@/lib/data";
import { useApp } from "@/lib/app-context";

// Today's ongoing workout: tick each exercise as you finish it.
export default function TodayWorkout() {
    const { sched, toggleDone } = useApp();
    const k = key(new Date());
    const day = sched[k] || { rest: false, items: [] };
    const done = day.items.filter((x) => x.done).length;
    const all = !day.rest && day.items.length > 0 && done === day.items.length;

    return (
        <section className="today" aria-label="Today's workout">
            <div className="dh">
                <h3>Today’s workout</h3>
                {!day.rest && day.items.length > 0 && <span className="pill">{done}/{day.items.length} done</span>}
            </div>
            {day.rest ? (
                <p className="sub">Rest day today. Recover well.</p>
            ) : day.items.length === 0 ? (
                <p className="sub">Nothing scheduled today. Pick a muscle below to add a workout.</p>
            ) : (
                day.items.map((x, i) => (
                    <label key={i} className="chk tw">
                        <input type="checkbox" checked={!!x.done} onChange={() => toggleDone(k, i)} aria-label={`Mark ${x.e} as done`} />
                        <span className={x.done ? "done" : ""}>{x.e}<br /><small>{D[x.m].n} · {x.s} sets × {x.r}</small></span>
                    </label>
                ))
            )}
            {all && <p className="sub" style={{ color: "#9ed78a", margin: "8px 0 0" }}>All done for today. Nice work! See it on your Profile.</p>}
        </section>
    );
}