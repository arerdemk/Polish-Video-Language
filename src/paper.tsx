// Kağıda çizilmiş görünümün parçaları: kağıt, el çizimi çizgiler, el yazısı, küçük çizimler
import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, random, useCurrentFrame} from 'remotion';
import {C, caveat, inter, SAFE, SIZE} from './theme';
import type {Caption} from './components';

export const PENCIL = '#6B6860'; // çeviriler ve ikincil yazılar

// ---------- Kağıt ----------

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.18  0 0 0 0.09 0"/></filter><rect width="360" height="360" filter="url(#n)"/></svg>',
)}")`;

export const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{backgroundColor: '#FBF6E9'}}>
    {/* kareli defter */}
    <AbsoluteFill
      style={{
        backgroundImage: 'linear-gradient(rgba(70,120,170,0.10) 2px, transparent 2px), linear-gradient(90deg, rgba(70,120,170,0.10) 2px, transparent 2px)',
        backgroundSize: '60px 60px',
      }}
    />
    <AbsoluteFill style={{backgroundImage: GRAIN}} />
    {children}
  </AbsoluteFill>
);

// Sahne alanı: Instagram'ın kapatmadığı bölge, altyazının üstünde
export const STAGE = {w: 1080 - SAFE.left - SAFE.right, h: 1920 - SAFE.top - SAFE.bottom - 200};

export const Stage: React.FC<{durationInFrames: number; children: React.ReactNode}> = ({durationInFrames, children}) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [durationInFrames - 5, durationInFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top, width: STAGE.w, height: STAGE.h, opacity}}>{children}</div>;
};

// ---------- El çizimi çizgi ----------

export type Pt = [number, number];
export type Stroke = Pt[];

// Düz çizgi: uzunsa ara noktalar eklenir ki titreme görünsün
export const line = (x1: number, y1: number, x2: number, y2: number): Stroke => {
  const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 70));
  return Array.from({length: n + 1}, (_, i) => [x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n]);
};
export const curve = (...pts: Pt[]): Stroke => pts;
// Oval; sweep 360'tan büyükse kalemle çizilmiş gibi uçları üst üste biner
export const oval = (cx: number, cy: number, rx: number, ry: number, start = -100, sweep = 372): Stroke => {
  const n = Math.max(4, Math.round(Math.abs(sweep) / 28));
  return Array.from({length: n + 1}, (_, i) => {
    const a = ((start + (sweep * i) / n) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
};
export const box = (x: number, y: number, w: number, h: number): Stroke[] => [
  line(x - 3, y, x + w + 2, y),
  line(x + w, y - 3, x + w, y + h + 3),
  line(x + w + 3, y + h, x - 2, y + h),
  line(x, y + h + 3, x, y - 2),
];
export const arrow = (x1: number, y1: number, x2: number, y2: number, head = 26): Stroke[] => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const tip = (d: number): Pt => [x2 - head * Math.cos(a + d), y2 - head * Math.sin(a + d)];
  return [line(x1, y1, x2, y2), curve(tip(0.6), [x2, y2]), curve(tip(-0.6), [x2, y2])];
};

// Noktalardan geçen yumuşak yol (Catmull-Rom)
const toPath = (pts: Stroke, seed: string, amp: number) => {
  const p = pts.map(([x, y], i): Pt => [x + (random(`${seed}x${i}`) - 0.5) * 2 * amp, y + (random(`${seed}y${i}`) - 0.5) * 2 * amp]);
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    d += ` C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  }
  return d;
};

// Çizgileri sırayla çizer; bittikten sonra çizim hafifçe titremeye devam eder
export const Sketch: React.FC<{
  strokes: Stroke[];
  x?: number;
  y?: number;
  scale?: number;
  delay?: number;
  dur?: number;
  color?: string;
  width?: number;
  amp?: number;
  seed?: string;
}> = ({strokes, x = 0, y = 0, scale = 1, delay = 0, dur = 18, color = C.ink, width = 7, amp = 1.8, seed = 's'}) => {
  const f = useCurrentFrame();
  const boil = Math.floor(f / 7) % 3;
  const each = dur / strokes.length;
  return (
    <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={1} height={1}>
      <g transform={`scale(${scale})`} fill="none" stroke={color} strokeWidth={width / scale} strokeLinecap="round" strokeLinejoin="round">
        {strokes.map((st, i) => {
          const p = interpolate(f - delay - i * each, [0, Math.max(each, 4)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          if (p === 0) return null;
          return <path key={i} d={toPath(st, `${seed}${i}-${boil}`, amp / scale)} pathLength={1} strokeDasharray={p < 1 ? '1 1' : undefined} strokeDashoffset={p < 1 ? 1 - p : undefined} />;
        })}
      </g>
    </svg>
  );
};

// ---------- El yazısı ----------

// Yazı parçası: düz metin ya da renklenecek ek
export type Seg = string | {t: string; c: string};

export const Write: React.FC<{
  text: Seg | Seg[];
  x: number;
  y: number; // satırın dikey ortası
  size?: number;
  align?: 'left' | 'center';
  delay?: number;
  dur?: number;
  colorAt?: number; // eklerin renklendiği kare (varsayılan: yazı biter bitmez)
  color?: string;
}> = ({text, x, y, size = SIZE.sentence, align = 'center', delay = 0, dur, colorAt, color = C.ink}) => {
  const f = useCurrentFrame();
  const segs = Array.isArray(text) ? text : [text];
  const chars = segs.reduce((n, g) => n + (typeof g === 'string' ? g : g.t).length, 0);
  const d = dur ?? Math.max(6, Math.min(24, chars * 1.4));
  const p = interpolate(f - delay, [0, d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  const at = colorAt ?? delay + d;
  const c = interpolate(f - at, [0, 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pop = interpolate(f - at, [0, 5, 12], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (p === 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(${align === 'center' ? '-50%' : '0'}, -50%)`,
        fontFamily: caveat,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.2,
        whiteSpace: 'nowrap',
        color,
        clipPath: p < 1 ? `inset(-30% ${(1 - p) * 100}% -30% -5%)` : undefined,
      }}
    >
      {segs.map((g, i) =>
        typeof g === 'string' ? (
          <span key={i} style={{whiteSpace: 'pre'}}>{g}</span>
        ) : (
          <span key={i} style={{display: 'inline-block', color: interpolateColors(c, [0, 1], [color, g.c]), transform: `scale(${1 + 0.28 * pop})`, transformOrigin: 'left 70%'}}>
            {g.t}
          </span>
        ),
      )}
    </div>
  );
};

// ---------- Altyazı ----------

export const PaperCaptions: React.FC<{items: Caption[]; fps: number}> = ({items, fps}) => {
  const t = useCurrentFrame() / fps;
  const cur = items.find((c) => t >= c.from && t < c.to);
  if (!cur) return null;
  return (
    <div style={{position: 'absolute', left: SAFE.left, right: SAFE.right, bottom: SAFE.bottom + 10, height: 170, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{background: 'rgba(255,255,255,0.92)', color: C.ink, fontFamily: inter, fontWeight: 700, fontSize: 46, lineHeight: 1.25, padding: '14px 28px', borderRadius: 14, textAlign: 'center', whiteSpace: 'pre-line'}}>{cur.text}</div>
    </div>
  );
};

// ---------- Küçük çizimler (200 x 200) ----------

export const ART: Record<'kot' | 'kawa' | 'okno' | 'dom' | 'morze' | 'mama' | 'mleko', Stroke[]> = {
  kot: [
    oval(100, 66, 44, 36),
    curve([62, 48], [58, 12], [84, 32]),
    curve([116, 32], [142, 12], [138, 48]),
    curve([72, 96], [50, 140], [56, 188], [100, 192], [144, 188], [150, 140], [128, 96]),
    curve([148, 180], [184, 178], [188, 140], [172, 118]),
    oval(84, 62, 3, 5),
    oval(116, 62, 3, 5),
    curve([92, 78], [100, 84], [108, 78]),
    line(48, 70, 22, 64),
    line(48, 80, 24, 84),
    line(152, 70, 178, 64),
    line(152, 80, 176, 84),
  ],
  kawa: [
    oval(90, 88, 62, 14),
    curve([28, 90], [34, 140], [56, 170], [90, 172], [124, 170], [146, 140], [152, 90]),
    curve([150, 104], [186, 98], [184, 142], [138, 144]),
    curve([14, 178], [50, 192], [130, 192], [166, 178]),
    curve([70, 62], [60, 48], [80, 36], [70, 18]),
    curve([108, 62], [98, 48], [118, 36], [108, 18]),
  ],
  okno: [...box(34, 16, 132, 160), line(100, 18, 100, 174), line(36, 92, 164, 92), line(20, 184, 180, 184)],
  dom: [
    line(12, 92, 100, 18),
    line(100, 18, 188, 92),
    line(34, 78, 34, 184),
    line(34, 184, 166, 184),
    line(166, 184, 166, 78),
    ...[line(82, 184, 82, 124), line(82, 124, 118, 124), line(118, 124, 118, 184)],
    ...box(56, 90, 24, 22),
    ...box(122, 90, 24, 22),
  ],
  morze: [
    oval(140, 52, 24, 24),
    curve([8, 104], [34, 86], [58, 104], [84, 118], [108, 104], [134, 86], [158, 104], [192, 114]),
    curve([8, 140], [34, 122], [58, 140], [84, 154], [108, 140], [134, 122], [158, 140], [192, 150]),
    curve([8, 176], [34, 158], [58, 176], [84, 190], [108, 176], [134, 158], [158, 176], [192, 186]),
  ],
  mama: [
    oval(100, 52, 32, 34),
    curve([68, 58], [54, 20], [100, 4], [146, 20], [134, 60], [142, 88]),
    curve([68, 58], [66, 76], [58, 88]),
    curve([84, 92], [66, 130], [48, 176]),
    line(48, 176, 152, 176),
    curve([152, 176], [134, 130], [116, 92]),
    curve([76, 108], [46, 122], [30, 146]),
    curve([124, 108], [154, 122], [170, 146]),
    oval(88, 50, 2.5, 4),
    oval(112, 50, 2.5, 4),
    curve([88, 66], [100, 74], [112, 66]),
    line(84, 178, 84, 198),
    line(116, 178, 116, 198),
  ],
  mleko: [oval(100, 28, 48, 10), line(52, 28, 64, 184), curve([64, 184], [100, 194], [136, 184]), line(136, 184, 148, 28), curve([56, 74], [78, 66], [100, 76], [122, 84], [144, 74])],
};

// Uyuyan kedi (420 x 220)
export const SLEEPING_CAT: Stroke[] = [
  oval(96, 128, 62, 50),
  curve([46, 100], [36, 48], [80, 80]),
  curve([112, 80], [152, 48], [148, 102]),
  curve([140, 92], [200, 20], [330, 24], [384, 110], [376, 188], [300, 200], [180, 200], [120, 176]),
  curve([376, 176], [420, 196], [330, 224], [230, 212], [196, 198]),
  curve([62, 126], [74, 136], [86, 126]),
  curve([106, 126], [118, 136], [130, 126]),
  curve([88, 146], [96, 152], [104, 146]),
];
