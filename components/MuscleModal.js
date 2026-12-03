"use client";
import { useEffect, useRef, useState } from "react";
import { D, TUT, nice } from "@/lib/data";
import { useApp } from "@/lib/app-context";

export default function MuscleModal({ muscle, date: initialDate, onClose }) {
  const ref = useRef(null);
  const { addExercise } = useApp();
  const [i, setI] = useState(0);
  const [date, setDate] = useState(initialDate);
  const [msg, setMsg] = useState("");
  useEffect(() => ref.current?.showModal(), []);

  const m = D[muscle];
  const x = m.ex[i];
  const steps = TUT[x[0]] || [x[3]];

  function add() {
    if (!date) return setMsg("Pick a day first.");
    setMsg(addExercise(date, muscle, i) ? `Added to ${nice(date)}.` : "That day is a rest day. Turn it off in the calendar to add workouts.");
  }

  return (
    <dialog ref={ref} id="mdlg" onClose={onClose} aria-labelledby="mTitle">
      <div className="dlg">
        <div className="dh">
          <h3 id="mTitle">{m.n}</h3>
          <button className="btn ghost" onClick={() => ref.current.close()} aria-label="Close">×</button>
        </div>
        <p className="sub" style={{ marginBottom: 14 }}>Choose an exercise to see how to do it.</p>
        <div className="mgrid">
          <div>
            {m.ex.map((e, k) => (
              <button key={k} className={"exbtn" + (k === i ? " on" : "")} onClick={() => { setI(k); setMsg(""); }}>
                {e[0]}<small>{e[1]} sets × {e[2]}</small>
              </button>
            ))}
          </div>
          <div>
            <h3 style={{ margin: "0 0 8px" }}>{x[0]}</h3>
            <span className="pill">{x[1]} sets × {x[2]}</span>
            <ol className="steps">{steps.map((s, k) => <li key={k}>{s}</li>)}</ol>
            <p className="sub" style={{ color: "var(--mut)" }}>Key cue: {x[3]}</p>
            <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent("how to " + x[0])}`} target="_blank" rel="noopener noreferrer" style={{ color: "var(--g)", fontSize: 14 }}>
              Watch a video tutorial
            </a>
            <div className="row">
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Day to add to" />
              <button className="btn" onClick={add}>Add to schedule</button>
            </div>
            <p className="sub" role="status" style={{ color: "var(--mut)" }}>{msg}</p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
