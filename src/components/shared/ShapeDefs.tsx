/**
 * Бүкіл сайтқа ортақ SVG clip-path пішіндері (objectBoundingBox — кез келген өлшемге созылады).
 * Қолдану: style={clip("cloud")} немесе className-да емес, inline стиль арқылы (Safari үшін -webkit- те қойылады).
 *   cloud      — үсті бұлт тәрізді (галерея, фото)
 *   stamp      — төрт жағы да толқынды «марка» жиегі (галерея)
 *   waveTop    — үстіңгі жиегі толқынды карточка (топтар)
 *   waveBottom — астыңғы жиегі толқынды карточка (байланыс)
 */

type Pt = [number, number];

/** a→b түзу бойымен n иірімді толқын (квадраттық Безье), нормаль бойынша amp ауытқумен */
function wave(a: Pt, b: Pt, n: number, amp: number) {
  const [ax, ay] = a;
  const [bx, by] = b;
  const dx = (bx - ax) / n;
  const dy = (by - ay) / n;
  const len = Math.hypot(bx - ax, by - ay) || 1;
  // нормаль (сыртқа қарай — сағат тілімен жүргенде сол жақ)
  const nx = (by - ay) / len;
  const ny = -(bx - ax) / len;
  let d = "";
  for (let i = 0; i < n; i++) {
    const sign = i % 2 === 0 ? 1 : -1;
    const cx = ax + dx * (i + 0.5) + nx * amp * sign * 2;
    const cy = ay + dy * (i + 0.5) + ny * amp * sign * 2;
    const ex = ax + dx * (i + 1);
    const ey = ay + dy * (i + 1);
    d += `Q${cx.toFixed(4)},${cy.toFixed(4)} ${ex.toFixed(4)},${ey.toFixed(4)} `;
  }
  return d;
}

const m = 0.035;
const shapes = {
  cloud:
    "M0.07,0.2 C0.07,0.11 0.16,0.05 0.26,0.08 C0.3,0.02 0.38,0 0.46,0.01 C0.54,0.02 0.6,0.05 0.63,0.1 C0.7,0.05 0.8,0.06 0.86,0.12 C0.94,0.14 1,0.21 1,0.29 L1,0.89 C1,0.95 0.95,1 0.89,1 L0.11,1 C0.05,1 0,0.95 0,0.89 L0,0.29 C0,0.24 0.03,0.21 0.07,0.2 Z",
  stamp: `M${m},${m} ${wave([m, m], [1 - m, m], 6, m * 0.55)}${wave([1 - m, m], [1 - m, 1 - m], 8, m * 0.55)}${wave([1 - m, 1 - m], [m, 1 - m], 6, m * 0.55)}${wave([m, 1 - m], [m, m], 8, m * 0.55)}Z`,
  waveTop: `M0,0.07 ${wave([0, 0.07], [1, 0.07], 6, 0.018)}L1,0.9 Q1,1 0.9,1 L0.1,1 Q0,1 0,0.9 Z`,
  waveBottom: `M0.07,0 L0.93,0 Q1,0 1,0.07 L1,0.93 ${wave([1, 0.93], [0, 0.93], 7, 0.016)}L0,0.07 Q0,0 0.07,0 Z`,
} as const;

export type ClipShape = keyof typeof shapes;

export function clip(shape: ClipShape) {
  const v = `url(#sk-${shape})`;
  return { clipPath: v, WebkitClipPath: v } as const;
}

export function ShapeDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" focusable="false" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
      <defs>
        {(Object.keys(shapes) as ClipShape[]).map((k) => (
          <clipPath key={k} id={`sk-${k}`} clipPathUnits="objectBoundingBox">
            <path d={shapes[k]} />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}
