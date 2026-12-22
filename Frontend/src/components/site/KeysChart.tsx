// Dashboard "Keys bought" chart. Mirrors the drawing the original site does in the browser:
// the SVG is as wide as its box, so it is redrawn whenever the box changes size.
import { useEffect, useRef, useState, type PointerEvent } from "react";

export type ChartDay = { label: string; day: number; keys: number };

const LEFT = 28;
const RIGHT_GAP = 8;
const BASE_Y = 196;
const TOP_Y = 38;

export function KeysChart({ days }: { days: ChartDay[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(300);
  const [tipWidth, setTipWidth] = useState(110);
  const [selected, setSelected] = useState(days.length - 1);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      setWidth(box.clientWidth);
      if (tipRef.current) setTipWidth(tipRef.current.offsetWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const max = Math.max(4, ...days.map((d) => d.keys));
  const step = days.length > 1 ? (width - RIGHT_GAP - LEFT) / (days.length - 1) : 0;
  const x = (i: number) => LEFT + step * i;
  const y = (keys: number) => BASE_Y - (keys / max) * (BASE_Y - TOP_Y);

  let line = `M${x(0)},${y(days[0]?.keys ?? 0)}`;
  for (let i = 1; i < days.length; i++) {
    const mid = (x(i - 1) + x(i)) / 2;
    line += ` C${mid},${y(days[i - 1]?.keys ?? 0)} ${mid},${y(days[i]?.keys ?? 0)} ${x(i)},${y(days[i]?.keys ?? 0)}`;
  }
  const lastX = x(days.length - 1);
  const area = `${line} L${lastX},${BASE_Y} L${LEFT},${BASE_Y} Z`;

  const current = days[selected];
  const selectedX = x(selected);
  const tipLeft = Math.min(Math.max(selectedX, tipWidth / 2), width - tipWidth / 2);

  const pick = (event: PointerEvent<HTMLDivElement>) => {
    if (step === 0) return;
    const offset = event.clientX - event.currentTarget.getBoundingClientRect().left;
    const index = Math.round((offset - LEFT) / step);
    setSelected(Math.min(days.length - 1, Math.max(0, index)));
  };

  return (
    <div className="chart" id="chart" ref={boxRef} onPointerDown={pick}>
      <div className="tip" id="tip" ref={tipRef} style={{ left: tipLeft }}>
        {current ? `${current.keys} keys · ${current.label}` : ""}
      </div>
      <svg viewBox={`0 0 ${width} 220`}>
        {[0, 1, 2, 3, 4].map((tick) => {
          const tickY = BASE_Y - (tick / 4) * (BASE_Y - TOP_Y);
          return (
            <g key={tick}>
              <line x1={LEFT} x2={width} y1={tickY} y2={tickY} stroke="var(--line)" strokeDasharray="2 6" />
              <text x="0" y={tickY + 4}>
                {Math.round((max * tick) / 4)}
              </text>
            </g>
          );
        })}
        <linearGradient id="cf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--p)", stopOpacity: 0.5 }} />
          <stop offset="1" style={{ stopColor: "var(--p)", stopOpacity: 0.03 }} />
        </linearGradient>
        <path d={area} fill="url(#cf)" />
        <path d={line} fill="none" stroke="var(--hi)" strokeWidth="3" strokeLinecap="round" />
        {days.map((d, i) =>
          i % 3 === 1 ? (
            <text key={d.label} x={x(i)} y="216" textAnchor="middle">
              {d.day}
            </text>
          ) : null,
        )}
        <line y1="30" y2={BASE_Y} stroke="var(--mu)" x1={selectedX} x2={selectedX} />
        <circle r="6" fill="var(--card)" stroke="var(--hi)" strokeWidth="3" cx={selectedX} cy={y(current?.keys ?? 0)} />
      </svg>
    </div>
  );
}
