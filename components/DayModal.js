"use client";
import { useEffect, useRef, useState } from "react";
import { D, nice } from "@/lib/data";
import { useApp } from "@/lib/app-context";

export default function DayModal({ date, onClose }) {
  const ref = useRef(null);
  const { sched, addExercise, removeItem, setRest, toggleDone } = useApp();
  const [mu, setMu] = useState("chest");
  const [ei, setEi] = useState(0);
  useEffect(() => ref.current?.showModal(), []);
  const day = sched[date] || { rest: false, items: [] };

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="dTitle">
      <div className="dlg">
        <h3 id="dTitle">{nice(date)}</h3>
        <div className="restbar">
          <input type="checkbox" id="restChk" checked={!!day.rest} onChange={(e) => setRest(date, e.target.checked)} />
          <label htmlFor="restChk">Make this a rest day</label>
        </div>
        {day.rest ? (
          <p className="sub">Rest day. Recovery is where the growth happens.</p>
        ) : day.items.length ? (
          day.items.map((x, i) => (
            <div className="item" key={i}>
              <label className="chk">
                <input type="checkbox" checked={!!x.done} onChange={() => toggleDone(date, i)} aria-label={`Mark ${x.e} as done`} />
                <span className={x.done ? "done" : ""}>{x.e}<br /><small>{D[x.m].n} · {x.s} sets × {x.r}</small></span>
              </label>
              <button onClick={() => removeItem(date, i)} aria-label={`Remove ${x.e}`}>×</button>
            </div>
          ))
        ) : (
          <p className="sub">Nothing planned yet. Pick a muscle group and exercise below.</p>
        )}
        {!day.rest && (
          <>
            <div className="row">
              <select value={mu} onChange={(e) => { setMu(e.target.value); setEi(0); }} aria-label="Muscle group">
                {Object.entries(D).map(([k, v]) => <option key={k} value={k}>{v.n}</option>)}
              </select>
              <select value={ei} onChange={(e) => setEi(+e.target.value)} aria-label="Exercise">
                {D[mu].ex.map((x, i) => <option key={i} value={i}>{x[0]} ({x[1]}×{x[2]})</option>)}
              </select>
            </div>
            <button className="btn" onClick={() => addExercise(date, mu, ei)}>Add to this day</button>
          </>
        )}
        <div className="row" style={{ justifyContent: "flex-end", marginBottom: 0 }}>
          <button className="btn ghost" onClick={() => ref.current.close()}>Done</button>
        </div>
      </div>
    </dialog>
  );
}
