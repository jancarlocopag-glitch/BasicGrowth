"use client";
import { D, FRONT, BACK } from "@/lib/data";

function Sil({ ox }) {
  return (
    <g className="sil" transform={`translate(${ox},0)`}>
      <circle cx="100" cy="40" r="18" />
      <rect x="92" y="56" width="16" height="16" />
      <path d="M58 78Q100 66 142 78L130 205Q100 215 70 205Z" />
      <g strokeWidth="20" strokeLinecap="round">
        <line x1="54" y1="88" x2="42" y2="190" />
        <line x1="146" y1="88" x2="158" y2="190" />
        <line x1="86" y1="215" x2="82" y2="372" strokeWidth="34" />
        <line x1="114" y1="215" x2="118" y2="372" strokeWidth="34" />
      </g>
    </g>
  );
}

function Muscles({ set, ox, selected, onPick }) {
  return Object.entries(set).map(([id, shapes]) =>
    shapes.map(([cx, cy, rx, ry, rot], k) => (
      <ellipse
        key={id + k}
        className={"m" + (selected === id ? " sel" : "")}
        tabIndex={0}
        role="button"
        aria-label={D[id].n}
        cx={cx + ox}
        cy={cy}
        rx={rx}
        ry={ry}
        transform={`rotate(${rot} ${cx + ox} ${cy})`}
        onClick={() => onPick(id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onPick(id);
          }
        }}
      />
    ))
  );
}

export default function Anatomy({ selected, onPick }) {
  return (
    <svg className="body" viewBox="0 0 420 400" role="group" aria-label="Human anatomy, front and back">
      <Sil ox={5} />
      <Sil ox={215} />
      <Muscles set={FRONT} ox={5} selected={selected} onPick={onPick} />
      <Muscles set={BACK} ox={215} selected={selected} onPick={onPick} />
      <text className="lbl" x="105" y="396">Front</text>
      <text className="lbl" x="315" y="396">Back</text>
    </svg>
  );
}
