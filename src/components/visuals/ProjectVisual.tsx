import type { VisualKey } from "@/content/projects";

const INK = "#14201C";
const ACCENT = "#0E5C54";
const ACCENT2 = "#1C7A70";
const CLAY = "#B26B3E";
const LINE = "rgba(20,32,28,0.16)";

interface Props {
  variant: VisualKey;
  className?: string;
}

/**
 * Generative cartographic line-art, one motif per project.
 * Drawn deterministically so every render is identical and lightweight.
 */
export default function ProjectVisual({ variant, className }: Props) {
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="300" fill="#EFEDE6" />
      {renderMotif(variant)}
    </svg>
  );
}

function renderMotif(v: VisualKey) {
  switch (v) {
    case "contour":
      return <Contour />;
    case "flow":
      return <Flow />;
    case "bars":
      return <Bars />;
    case "blocks":
      return <Blocks />;
    case "radial":
      return <Radial />;
    case "intersection":
      return <Intersection />;
    case "fabric":
      return <Fabric />;
    case "watershed":
      return <Watershed />;
    case "org":
      return <Org />;
    default:
      return null;
  }
}

/* --- Flood resilience: nested topographic contours + flood node ---------- */
function Contour() {
  const rings = [10, 30, 52, 78, 108, 142, 180];
  return (
    <g>
      {rings.map((r, i) => (
        <ellipse
          key={r}
          cx="200"
          cy="150"
          rx={r * 1.5}
          ry={r}
          fill="none"
          stroke={i === 3 ? ACCENT : LINE}
          strokeWidth={i === 3 ? 1.6 : 1}
        />
      ))}
      {[
        [150, 110],
        [262, 168],
        [196, 196],
        [120, 178],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill={i === 0 ? CLAY : ACCENT} />
      ))}
    </g>
  );
}

/* --- Crowd flow: streamlines converging toward a node -------------------- */
function Flow() {
  const lines = Array.from({ length: 9 });
  return (
    <g>
      {lines.map((_, i) => {
        const y = 30 + i * 30;
        return (
          <path
            key={i}
            d={`M -10 ${y} C 120 ${y}, 160 150, 300 150 S 380 ${300 - y}, 410 ${300 - y}`}
            fill="none"
            stroke={i % 4 === 0 ? ACCENT : LINE}
            strokeWidth={i % 4 === 0 ? 1.5 : 1}
          />
        );
      })}
      <circle cx="300" cy="150" r="6" fill={CLAY} />
      <circle cx="300" cy="150" r="13" fill="none" stroke={ACCENT} strokeWidth="1.2" />
    </g>
  );
}

/* --- Economy: stepped bar field ----------------------------------------- */
function Bars() {
  const heights = [70, 120, 90, 150, 60, 180, 110, 200, 95, 140];
  return (
    <g>
      {heights.map((h, i) => (
        <rect
          key={i}
          x={24 + i * 36}
          y={260 - h}
          width="20"
          height={h}
          fill={h >= 150 ? ACCENT : "none"}
          stroke={ACCENT}
          strokeWidth="1.2"
        />
      ))}
      <line x1="14" y1="260" x2="386" y2="260" stroke={INK} strokeWidth="1.4" />
      <path d="M 24 200 L 96 170 L 168 150 L 240 110 L 312 90 L 384 60" fill="none" stroke={CLAY} strokeWidth="1.6" />
    </g>
  );
}

/* --- Housing: settlement blocks with varied density ---------------------- */
function Blocks() {
  const cols = 8;
  const rows = 5;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const fill = (r + c) % 3 === 0 ? ACCENT : (r * c) % 4 === 0 ? CLAY : "none";
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={28 + c * 44}
          y={28 + r * 50}
          width="34"
          height="38"
          fill={fill}
          fillOpacity={fill === "none" ? 0 : 0.85}
          stroke={LINE}
          strokeWidth="1"
        />
      );
    }
  }
  return <g>{cells}</g>;
}

/* --- TOD site plan: radial influence rings + spokes ---------------------- */
function Radial() {
  const spokes = 12;
  return (
    <g transform="translate(200 150)">
      {[40, 80, 120].map((r, i) => (
        <circle key={r} r={r} fill="none" stroke={i === 1 ? ACCENT : LINE} strokeWidth={i === 1 ? 1.6 : 1} />
      ))}
      {Array.from({ length: spokes }).map((_, i) => {
        const a = (i / spokes) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 14}
            y1={Math.sin(a) * 14}
            x2={Math.cos(a) * 135}
            y2={Math.sin(a) * 135}
            stroke={LINE}
            strokeWidth="1"
          />
        );
      })}
      <circle r="8" fill={CLAY} />
      {[0, 3, 6, 9].map((i) => {
        const a = (i / spokes) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 80} cy={Math.sin(a) * 80} r="4" fill={ACCENT} />;
      })}
    </g>
  );
}

/* --- Intersection: 4-arm junction with conflict points ------------------- */
function Intersection() {
  return (
    <g>
      <line x1="200" y1="0" x2="200" y2="300" stroke={LINE} strokeWidth="26" />
      <line x1="0" y1="150" x2="400" y2="150" stroke={LINE} strokeWidth="26" />
      <line x1="200" y1="0" x2="200" y2="300" stroke={INK} strokeWidth="1" strokeDasharray="8 8" />
      <line x1="0" y1="150" x2="400" y2="150" stroke={INK} strokeWidth="1" strokeDasharray="8 8" />
      {[
        [176, 126],
        [224, 126],
        [176, 174],
        [224, 174],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={CLAY} />
      ))}
      <circle cx="200" cy="150" r="30" fill="none" stroke={ACCENT} strokeWidth="1.6" />
    </g>
  );
}

/* --- Urban fabric: organic vs gridded morphology ------------------------- */
function Fabric() {
  const left: React.ReactNode[] = [];
  for (let i = 0; i < 14; i++) {
    const x = 20 + (i % 5) * 30 + (i % 2) * 8;
    const y = 30 + Math.floor(i / 5) * 60 + (i % 3) * 10;
    left.push(<rect key={`l${i}`} x={x} y={y} width={18 + (i % 3) * 6} height={14 + (i % 4) * 6} fill="none" stroke={ACCENT} strokeWidth="1" transform={`rotate(${(i % 5) * 6} ${x} ${y})`} />);
  }
  const right: React.ReactNode[] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      right.push(<rect key={`r${r}-${c}`} x={228 + c * 50} y={30 + r * 62} width="40" height="46" fill={(r + c) % 2 === 0 ? CLAY : "none"} fillOpacity="0.7" stroke={LINE} strokeWidth="1" />);
    }
  }
  return (
    <g>
      {left}
      <line x1="200" y1="14" x2="200" y2="286" stroke={INK} strokeWidth="1" strokeDasharray="4 6" />
      {right}
    </g>
  );
}

/* --- Watershed: stream-order branching network --------------------------- */
function Watershed() {
  return (
    <g stroke={ACCENT} fill="none">
      <path d="M 30 270 C 120 230, 150 180, 200 150" strokeWidth="2.4" />
      <path d="M 200 150 C 250 120, 300 90, 370 40" strokeWidth="2.4" />
      <path d="M 200 150 C 230 110, 280 110, 330 70" strokeWidth="1.6" />
      <path d="M 110 235 C 140 200, 180 200, 210 175" strokeWidth="1.4" />
      <path d="M 150 200 C 170 170, 210 175, 250 145" strokeWidth="1.2" />
      <path d="M 250 120 C 270 95, 300 100, 330 80" strokeWidth="1" />
      {[
        [30, 270],
        [200, 150],
        [370, 40],
        [330, 70],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={i === 1 ? CLAY : ACCENT} stroke="none" />
      ))}
    </g>
  );
}

/* --- Governance: institutional org tree --------------------------------- */
function Org() {
  return (
    <g>
      <line x1="200" y1="50" x2="200" y2="100" stroke={LINE} strokeWidth="1.4" />
      <line x1="90" y1="100" x2="310" y2="100" stroke={LINE} strokeWidth="1.4" />
      {[90, 200, 310].map((x) => (
        <line key={x} x1={x} y1="100" x2={x} y2="140" stroke={LINE} strokeWidth="1.4" />
      ))}
      <Node x={200} y={36} primary />
      {[90, 200, 310].map((x, i) => (
        <Node key={x} x={x} y={156} accent={i === 1} />
      ))}
      {[60, 120, 170, 230, 280, 340].map((x, i) => (
        <g key={x}>
          <line x1={i < 3 ? 90 : i < 5 ? 200 : 310} y1="178" x2={x} y2="210" stroke={LINE} strokeWidth="1" />
          <Node x={x} y={226} small />
        </g>
      ))}
    </g>
  );
}

function Node({
  x,
  y,
  primary,
  accent,
  small,
}: {
  x: number;
  y: number;
  primary?: boolean;
  accent?: boolean;
  small?: boolean;
}) {
  const w = small ? 30 : primary ? 60 : 46;
  const h = small ? 16 : 22;
  return (
    <rect
      x={x - w / 2}
      y={y - h / 2}
      width={w}
      height={h}
      rx="2"
      fill={primary ? ACCENT : accent ? CLAY : "#EFEDE6"}
      stroke={primary || accent ? "none" : ACCENT2}
      strokeWidth="1.2"
    />
  );
}
