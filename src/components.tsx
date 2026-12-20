import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, caveat, inter, SAFE, SIZE, CASE_COLORS} from './theme';

// ---------- Ortak tipler ----------

export type Kind = 'adj' | 'noun';
// Bir kelime: kök + eski ek -> yeni ek. Değişmeyen kelimede old/neu boş.
export type Word = {stem: string; old?: string; neu?: string; kind?: Kind};
export type Caption = {from: number; to: number; text: string}; // saniye

const kindColor = (k?: Kind) => (k === 'adj' ? C.adj : k === 'noun' ? C.noun : C.ink);

// ---------- Tuval ----------

export const Board: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{backgroundColor: C.bg}}>
    {/* Hafif tahta dokusu: çok açık ızgara */}
    <AbsoluteFill
      style={{
        backgroundImage:
          'linear-gradient(rgba(0,0,0,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.025) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }}
    />
    {children}
  </AbsoluteFill>
);

// Güvenli alan içindeki içerik kutusu (altyazı bandının üstünde biter)
export const Safe: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div
    style={{
      position: 'absolute',
      top: SAFE.top,
      left: SAFE.left,
      right: SAFE.right,
      bottom: SAFE.bottom + 200,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 40,
      ...style,
    }}
  >
    {children}
  </div>
);

// ---------- Küçük yardımcılar ----------

export const useIn = (delay = 0, dur = 12) => {
  const f = useCurrentFrame();
  return interpolate(f - delay, [0, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
};

export const usePop = (delay = 0) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping: 12, stiffness: 160}});
};

export const Label: React.FC<{text: string; color?: string; delay?: number; size?: number}> = ({text, color = C.ink, delay = 0, size = SIZE.label}) => {
  const p = usePop(delay);
  return (
    <div
      style={{
        fontFamily: inter,
        fontWeight: 900,
        fontSize: size,
        letterSpacing: 2,
        color: '#fff',
        background: color,
        padding: '10px 28px',
        borderRadius: 18,
        transform: `scale(${p})`,
        opacity: p,
      }}
    >
      {text}
    </div>
  );
};

export const Tick: React.FC<{delay?: number; size?: number}> = ({delay = 0, size = 110}) => {
  const p = useIn(delay, 14);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="44" fill="none" stroke={C.ok} strokeWidth="8" strokeDasharray={277} strokeDashoffset={277 * (1 - p)} />
      <path d="M28 52 L44 67 L73 36" fill="none" stroke={C.ok} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={70} strokeDashoffset={70 * (1 - interpolate(p, [0.5, 1], [0, 1], {extrapolateLeft: 'clamp'}))} />
    </svg>
  );
};

// ---------- Kelime ve ek değişimi ----------

// Bir kelimenin eki: changeAt karesinden önce eski ek (mürekkep), sonra yeni ek (renkli, büyür)
export const WordView: React.FC<{w: Word; changeAt?: number; size?: number; bad?: boolean}> = ({w, changeAt, size = SIZE.sentence, bad}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const changed = changeAt !== undefined && f >= changeAt;
  const pop = changeAt === undefined ? 1 : spring({frame: f - changeAt, fps, config: {damping: 10, stiffness: 180}});
  const ink = bad ? C.bad : C.ink;
  const ending = w.neu ?? '';
  return (
    <span style={{fontFamily: caveat, fontWeight: 700, fontSize: size, color: ink, whiteSpace: 'nowrap'}}>
      {w.stem}
      {w.old !== undefined && !changed && <span>{w.old}</span>}
      {w.neu !== undefined && (changed || changeAt === undefined) && (
        <span
          style={{
            fontFamily: inter,
            fontWeight: 900,
            fontSize: size * (SIZE.ending / SIZE.sentence) * 0.85,
            color: kindColor(w.kind),
            display: 'inline-block',
            marginLeft: size * 0.12,
            transform: `scale(${0.6 + 0.4 * pop})`,
            transformOrigin: 'left bottom',
          }}
        >
          {ending}
        </span>
      )}
    </span>
  );
};

// Kelime dizisi; her kelimenin kendi değişim karesi olabilir
export const Phrase: React.FC<{words: Word[]; changeAt?: number[]; size?: number; bad?: boolean; wrap?: boolean}> = ({words, changeAt, size, bad, wrap}) => (
  <div style={{display: 'flex', flexWrap: wrap ? 'wrap' : 'nowrap', justifyContent: 'center', alignItems: 'baseline', columnGap: (size ?? SIZE.sentence) * 0.3, rowGap: 10}}>
    {words.map((w, i) => (
      <WordView key={i} w={w} changeAt={changeAt?.[i]} size={size} bad={bad} />
    ))}
  </div>
);

// Ek değişim açıklaması: "sıfat  -a → -ą"
export const RuleChip: React.FC<{kind: Kind; label: string; from: string; to: string; delay?: number}> = ({kind, label, from, to, delay = 0}) => {
  const p = usePop(delay);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 20, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, fontFamily: inter, fontWeight: 700, fontSize: 48}}>
      <span style={{color: C.ink, width: 300, textAlign: 'right'}}>{label}</span>
      <span style={{color: C.ink}}>-{from}</span>
      <span style={{color: C.ink}}>→</span>
      <span style={{color: kindColor(kind), fontWeight: 900, fontSize: 64}}>-{to}</span>
    </div>
  );
};

// ---------- Çöp adam ve konuşma balonu ----------

export const StickFigure: React.FC<{delay?: number}> = ({delay = 0}) => {
  const p = useIn(delay, 20);
  const d = 400;
  return (
    <svg width={240} height={360} viewBox="0 0 240 360">
      <g fill="none" stroke={C.ink} strokeWidth={9} strokeLinecap="round" strokeDasharray={d} strokeDashoffset={d * (1 - p)}>
        <circle cx="120" cy="60" r="44" />
        <path d="M120 104 L120 230" />
        <path d="M120 140 L60 200" />
        <path d="M120 140 L180 190" />
        <path d="M120 230 L70 340" />
        <path d="M120 230 L170 340" />
      </g>
    </svg>
  );
};

// Daktilo gibi yazılan balon; kötü kısımlar badAt karesinde kırmızıya döner
export const SpeechBubble: React.FC<{parts: {text: string; bad?: boolean}[]; typeFrom?: number; cps?: number; badAt?: number}> = ({
  parts,
  typeFrom = 0,
  cps = 22,
  badAt,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const shown = Math.max(0, Math.floor(((f - typeFrom) / fps) * cps));
  let left = shown;
  const isBad = badAt !== undefined && f >= badAt;
  return (
    <div
      style={{
        position: 'relative',
        background: '#fff',
        border: `7px solid ${C.ink}`,
        borderRadius: 48,
        padding: '36px 44px',
        maxWidth: 820,
        fontFamily: caveat,
        fontWeight: 700,
        fontSize: SIZE.sentence,
        lineHeight: 1.15,
        color: C.ink,
      }}
    >
      {parts.map((pt, i) => {
        const visible = pt.text.slice(0, Math.max(0, left));
        left -= pt.text.length;
        const red = pt.bad && isBad;
        return (
          <span key={i} style={{color: red ? C.bad : C.ink, textDecoration: red ? `underline wavy ${C.bad} 5px` : 'none', textUnderlineOffset: 14}}>
            {visible}
          </span>
        );
      })}
      {/* balon kuyruğu */}
      <div style={{position: 'absolute', bottom: -46, left: 120, width: 0, height: 0, borderLeft: '30px solid transparent', borderRight: '30px solid transparent', borderTop: `46px solid ${C.ink}`}} />
    </div>
  );
};

export const BadMark: React.FC<{delay?: number}> = ({delay = 0}) => {
  const p = usePop(delay);
  return <div style={{fontFamily: inter, fontWeight: 900, fontSize: 120, color: C.bad, transform: `scale(${p}) rotate(${-8 * p}deg)`, opacity: p}}>✗</div>;
};

// ---------- Tetikleyici ok ----------

export const DrawArrow: React.FC<{delay?: number; length?: number; color?: string}> = ({delay = 0, length = 200, color = C.ink}) => {
  const p = useIn(delay, 16);
  return (
    <svg width={80} height={length} viewBox={`0 0 80 ${length}`}>
      <path d={`M40 0 L40 ${length - 10}`} stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={length} strokeDashoffset={length * (1 - p)} />
      <path d={`M12 ${length - 40} L40 ${length - 6} L68 ${length - 40}`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.9 ? 1 : 0} />
    </svg>
  );
};

// ---------- Hal tablosu ----------

// asMianownik: Biernik eki Mianownik ile aynı -> küçük "= Mianownik" etiketi
export type TableCol = {title: string; sub: string; adj: string; noun: string; asMianownik?: boolean};

export const CaseTable: React.FC<{caseName: string; cols: TableCol[]; examples?: React.ReactNode[]; focus: number; stepFrames?: number; dimAt?: number}> = ({
  caseName,
  cols,
  examples,
  focus,
  stepFrames = 18,
  dimAt = 130,
}) => {
  const f = useCurrentFrame();
  const color = CASE_COLORS[caseName] ?? C.ink;
  const cell = (v: string, kind: Kind, tag: boolean | undefined) => {
    const lines = v.split(' / ');
    const fs = lines.length > 2 ? 40 : SIZE.table;
    return (
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
        <div style={{fontFamily: inter, fontWeight: 900, fontSize: fs, color: kindColor(kind), textAlign: 'center', lineHeight: 1.05}}>
          {lines.length > 2 ? lines.map((l, i) => <div key={i}>{l}</div>) : lines.join(' / ')}
        </div>
        {tag && <div style={{fontFamily: inter, fontWeight: 700, fontSize: 20, color: CASE_COLORS.Mianownik, border: `2px solid ${CASE_COLORS.Mianownik}`, borderRadius: 8, padding: '2px 6px'}}>= Mianownik</div>}
      </div>
    );
  };
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, width: '100%'}}>
      <Label text={`${caseName.toUpperCase()} · KOGO? CO?`} color={color} size={48} />
      <div style={{display: 'grid', gridTemplateColumns: `150px repeat(${cols.length}, 1fr)`, width: '100%', border: `6px solid ${C.ink}`, borderRadius: 24, overflow: 'hidden', background: '#fff'}}>
        <div />
        {cols.map((c, i) => {
          const p = useInAt(f, i * stepFrames);
          const dim = f >= dimAt && i !== focus ? 0.45 : 1;
          return (
            <div key={i} style={{opacity: p * dim, padding: '14px 6px', textAlign: 'center', borderLeft: `3px solid ${C.ink}`, background: i === focus && f >= dimAt ? '#F3EFFF' : 'transparent'}}>
              <div style={{fontFamily: inter, fontWeight: 900, fontSize: 30, color: C.ink}}>{c.title}</div>
              <div style={{fontFamily: inter, fontWeight: 700, fontSize: 24, color: '#666'}}>{c.sub}</div>
            </div>
          );
        })}
        {(['adj', 'noun'] as const).map((row) => (
          <React.Fragment key={row}>
            <div style={{fontFamily: inter, fontWeight: 900, fontSize: 21, letterSpacing: 0.5, color: kindColor(row), display: 'flex', alignItems: 'center', justifyContent: 'center', borderTop: `3px solid ${C.ink}`, padding: '8px 12px', textAlign: 'center'}}>
              {row === 'adj' ? 'ADJECTIVE' : 'NOUN'}
            </div>
            {cols.map((c, i) => {
              const p = useInAt(f, i * stepFrames + 6);
              const dim = f >= dimAt && i !== focus ? 0.45 : 1;
              return (
                <div key={i} style={{opacity: p * dim, borderTop: `3px solid ${C.ink}`, borderLeft: `3px solid ${C.ink}`, padding: '22px 6px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: i === focus && f >= dimAt ? '#F3EFFF' : 'transparent'}}>
                  {row === 'adj' ? cell(c.adj, 'adj', c.asMianownik) : cell(c.noun, 'noun', c.asMianownik)}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center'}}>
        {(examples ?? []).map((e, i) => {
          const p = useInAt(f, cols.length * stepFrames + i * 8);
          const dim = f >= dimAt && i !== focus ? 0.3 : 1;
          return (
            <div key={i} style={{opacity: p * dim}}>
              {e}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Hook kurallarını bozmamak için kare tabanlı saf fonksiyon
function useInAt(f: number, delay: number, dur = 12) {
  return interpolate(f - delay, [0, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
}

// ---------- Geri sayım ----------

export const Countdown: React.FC<{from: number; seconds?: number}> = ({from, seconds = 3}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f - from;
  if (t < 0 || t >= seconds * fps) return null;
  const n = seconds - Math.floor(t / fps);
  const local = (t % fps) / fps;
  return (
    <div style={{fontFamily: inter, fontWeight: 900, fontSize: 200, color: C.ink, opacity: 1 - local * 0.6, transform: `scale(${1.2 - local * 0.3})`}}>{n}</div>
  );
};

// ---------- Kule (kapanış) ----------

export const Tower: React.FC<{cases: string[]; highlight: string; delay?: number}> = ({cases, highlight, delay = 0}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', gap: 8}}>
      {cases.map((c, i) => {
        const p = interpolate(f - delay - i * 4, [0, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const hi = c === highlight;
        return (
          <div
            key={c}
            style={{
              width: hi ? 520 : 460,
              padding: '10px 0',
              borderRadius: 12,
              background: hi ? CASE_COLORS[c] : '#fff',
              border: `5px solid ${hi ? CASE_COLORS[c] : C.muted}`,
              color: hi ? '#fff' : C.muted,
              fontFamily: inter,
              fontWeight: 900,
              fontSize: hi ? 40 : 30,
              textAlign: 'center',
              opacity: p,
              transform: `translateY(${(1 - p) * -40}px)`,
            }}
          >
            {c.toUpperCase()}
          </div>
        );
      })}
    </div>
  );
};

// ---------- Altyazı ----------

export const Captions: React.FC<{items: Caption[]}> = ({items}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const cur = items.find((c) => t >= c.from && t < c.to);
  if (!cur) return null;
  return (
    <div style={{position: 'absolute', left: SAFE.left, right: SAFE.right, bottom: SAFE.bottom + 20, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: '#fff', color: C.ink, fontFamily: inter, fontWeight: 700, fontSize: SIZE.caption, lineHeight: 1.2, padding: '14px 26px', borderRadius: 16, textAlign: 'center', boxShadow: '0 4px 0 rgba(0,0,0,0.12)', border: `3px solid ${C.ink}`}}>
        {cur.text}
      </div>
    </div>
  );
};
