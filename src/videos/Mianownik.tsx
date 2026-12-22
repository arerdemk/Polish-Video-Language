// Video 1: Mianownik (senaryo v1, onaylandı 2026-12-22)
// Kaynak: Beyin/projects/Polish Language Video/Videos/Mianownik/Mianownik - script.md
// Sessiz önizleme: süreler senaryodaki tahminler. Ses gelince SCENES içindeki `sec` ve `say`
// zamanları 01.mp3 … 10.mp3 kliplerine göre güncellenecek.
import React from 'react';
import {Sequence} from 'remotion';
import type {Caption} from '../components';
import {arrow, ART, box, curve, line, oval, Paper, PaperCaptions, PENCIL, Seg, Sketch, SLEEPING_CAT, Stage, STAGE, Write} from '../paper';
import {C, FPS} from '../theme';

const s = (sec: number) => Math.round(sec * FPS);
const MID = STAGE.w / 2;

const noun = (t: string): Seg => ({t, c: C.noun});
const adj = (t: string): Seg => ({t, c: C.adj});

// ---------- Sahneler ----------

const Title: React.FC = () => (
  <>
    <Write text="MIANOWNIK" x={MID} y={470} size={168} delay={3} dur={24} />
    <Sketch strokes={[curve([70, 590], [260, 572], [470, 584], [790, 566]), curve([120, 616], [360, 598], [740, 596])]} delay={28} dur={14} color={C.noun} width={9} />
    <Write text="case 1 of 7" x={MID} y={700} size={84} delay={42} color={PENCIL} />
  </>
);

const Dictionary: React.FC = () => (
  <>
    <Sketch
      strokes={[
        line(MID, 330, MID, 850),
        curve([MID, 330], [320, 280], [160, 280], [30, 310]),
        line(30, 310, 30, 830),
        curve([30, 830], [160, 800], [320, 800], [MID, 850]),
        curve([MID, 330], [540, 280], [700, 280], [830, 310]),
        line(830, 310, 830, 830),
        curve([830, 830], [700, 800], [540, 800], [MID, 850]),
        curve([20, 846], [160, 822], [320, 826], [MID, 874], [540, 826], [700, 822], [840, 846]),
      ]}
      delay={2}
      dur={26}
    />
    <Write text="dictionary" x={MID} y={210} size={84} delay={8} color={PENCIL} />
    {(['kot', 'kawa', 'okno'] as const).map((w, i) => (
      <React.Fragment key={w}>
        <Write text={w} x={225} y={410 + i * 150} size={124} delay={34 + i * 14} />
        <Sketch strokes={ART[w]} x={572} y={345 + i * 150} scale={0.62} delay={40 + i * 14} dur={14} width={5} seed={w} />
      </React.Fragment>
    ))}
  </>
);

const Questions: React.FC = () => (
  <>
    {([
      {q: 'Kto?', en: 'who?', w: 'mama', at: 1.3},
      {q: 'Co?', en: 'what?', w: 'kawa', at: 2.6},
    ] as const).map((r, i) => {
      const y = 330 + i * 460;
      return (
        <React.Fragment key={r.q}>
          <Write text={r.q} x={170} y={y - 20} size={176} delay={s(r.at)} />
          <Write text={r.en} x={170} y={y + 100} size={76} delay={s(r.at + 0.35)} color={PENCIL} />
          <Sketch strokes={arrow(340, y, 490, y)} delay={s(r.at + 0.45)} dur={8} color={C.noun} width={9} />
          <Sketch strokes={ART[r.w]} x={560} y={y - 190} scale={1.2} delay={s(r.at + 0.55)} dur={14} seed={r.w} />
          <Write text={r.w} x={680} y={y + 125} size={116} delay={s(r.at + 0.65)} />
        </React.Fragment>
      );
    })}
  </>
);

const Subject: React.FC = () => (
  <>
    <Sketch strokes={SLEEPING_CAT} x={200} y={170} scale={1.1} delay={2} dur={26} />
    {[0, 1, 2].map((i) => (
      <Write key={i} text="z" x={250 - i * 48} y={190 - i * 56} size={70 + i * 22} delay={26 + i * 9} color={PENCIL} />
    ))}
    <Write text="Kot śpi." x={MID} y={600} size={200} delay={s(0.6)} />
    <Sketch strokes={[oval(300, 606, 152, 108, -120, 385)]} delay={s(1.2)} dur={16} color={C.noun} width={9} />
    <Write text="subject" x={190} y={800} size={84} delay={s(1.7)} color={C.noun} />
    <Sketch strokes={arrow(215, 762, 250, 722, 22)} delay={s(1.9)} dur={8} color={C.noun} />
    <Write text="The cat is sleeping." x={MID} y={940} size={84} delay={s(2.7)} color={PENCIL} />
  </>
);

const ToJest: React.FC = () => (
  <>
    <Write text="To jest … = this is …" x={MID} y={130} size={92} delay={4} color={PENCIL} />
    {(['kot', 'kawa', 'okno'] as const).map((w, i) => {
      const at = s(1.9 + i * 0.95);
      const y = 350 + i * 280;
      return (
        <React.Fragment key={w}>
          <Sketch strokes={ART[w]} x={30} y={y - 105} scale={1.05} delay={at} dur={16} seed={w} />
          <Write text={`To jest ${w}.`} x={290} y={y} size={124} align="left" delay={at} />
        </React.Fragment>
      );
    })}
  </>
);

const GENDERS: {head: string; rule: string; words: [string, string][]; at: number}[] = [
  {head: 'he', rule: 'consonant', words: [['ko', 't'], ['do', 'm']], at: 1.7},
  {head: 'she', rule: '-a', words: [['kaw', 'a'], ['mam', 'a']], at: 3.3},
  {head: 'it', rule: '-o / -e', words: [['okn', 'o'], ['morz', 'e']], at: 4.3},
];
const ICONS = [['kot', 'dom'], ['kawa', 'mama'], ['okno', 'morze']] as const;
const COL = STAGE.w / 3;

const Gender: React.FC = () => (
  <>
    <Sketch strokes={[line(COL, 90, COL, 1060), line(COL * 2, 90, COL * 2, 1060), line(10, 330, 850, 330)]} delay={2} dur={20} width={6} />
    {GENDERS.map((g, i) => {
      const x = COL * (i + 0.5);
      return (
        <React.Fragment key={g.head}>
          <Write text={g.head} x={x} y={150} size={128} delay={8 + i * 8} />
          <Write text={[noun(g.rule)]} x={x} y={270} size={g.rule === 'consonant' ? 62 : 88} delay={s(g.at)} />
          {g.words.map(([stem, end], j) => (
            <React.Fragment key={stem}>
              <Sketch strokes={ART[ICONS[i][j]]} x={x - 85} y={385 + j * 350} scale={0.85} delay={s(g.at + 0.15 + j * 0.25)} dur={12} width={6} seed={stem} />
              <Write text={[stem, noun(end)]} x={x} y={625 + j * 350} size={104} delay={s(g.at + 0.2 + j * 0.25)} />
            </React.Fragment>
          ))}
        </React.Fragment>
      );
    })}
  </>
);

const Adjectives: React.FC = () => (
  <>
    <Write text="big = …" x={MID} y={110} size={92} delay={4} color={PENCIL} />
    {([
      ['y', 'dom'],
      ['a', 'kawa'],
      ['e', 'okno'],
    ] as const).map(([end, w], i) => {
      const at = s(1.6 + i * 1.05);
      const y = 330 + i * 290;
      return (
        <React.Fragment key={w}>
          <Sketch strokes={ART[w]} x={30} y={y - 115} scale={1.15} delay={at} dur={16} seed={w} />
          <Write text={['duż', adj(end), ` ${w}`]} x={310} y={y} size={150} align="left" delay={at} />
        </React.Fragment>
      );
    })}
  </>
);

const Summary: React.FC = () => {
  const rows: {head: string; rule: string; ex: Seg[]}[] = [
    {head: 'he', rule: 'consonant', ex: ['duż', adj('y'), ' do', noun('m')]},
    {head: 'she', rule: '-a', ex: ['duż', adj('a'), ' kaw', noun('a')]},
    {head: 'it', rule: '-o / -e', ex: ['duż', adj('e'), ' okn', noun('o')]},
  ];
  return (
    <>
      <Write text="MIANOWNIK" x={MID} y={150} size={136} delay={0} dur={12} />
      <Sketch strokes={[...box(5, 270, 850, 690), line(5, 500, 855, 500), line(5, 730, 855, 730), line(165, 270, 165, 960), line(440, 270, 440, 960)]} delay={4} dur={20} />
      {rows.map((r, i) => {
        const y = 385 + i * 230;
        const at = 14 + i * 8;
        return (
          <React.Fragment key={r.head}>
            <Write text={r.head} x={85} y={y} size={100} delay={at} dur={6} />
            <Write text={[noun(r.rule)]} x={302} y={y} size={r.rule === 'consonant' ? 66 : 92} delay={at + 4} dur={6} />
            <Write text={r.ex} x={648} y={y} size={98} delay={at + 8} dur={9} />
          </React.Fragment>
        );
      })}
    </>
  );
};

const Question: React.FC = () => (
  <>
    <Sketch strokes={ART.mleko} x={300} y={60} scale={1.3} delay={2} dur={18} />
    <Write text="mleko" x={MID} y={440} size={210} delay={8} />
    {['he?', 'she?', 'it?'].map((t, i) => {
      const x = COL * (i + 0.5);
      const at = s(1.2 + i * 0.5);
      return (
        <React.Fragment key={t}>
          <Sketch strokes={[oval(x, 712, 122, 92, -110 + i * 25, 380)]} delay={at} dur={12} color={C.noun} width={8} seed={t} />
          <Write text={t} x={x} y={706} size={104} delay={at + 3} />
        </React.Fragment>
      );
    })}
    <Write text="Tell me in the comments" x={MID} y={920} size={92} delay={s(2.8)} dur={16} />
    <Sketch strokes={arrow(MID, 980, MID, 1070)} delay={s(3.2)} dur={8} width={8} />
  </>
);

const Closing: React.FC = () => (
  <>
    <Write text="Practice quiz" x={MID} y={330} size={170} delay={2} dur={18} />
    <Sketch strokes={arrow(MID, 450, MID, 630, 44)} delay={22} dur={10} color={C.noun} width={11} />
    <Write text="link in bio" x={MID} y={760} size={170} delay={32} dur={14} />
    <Sketch strokes={[oval(MID, 768, 350, 130, -110, 382)]} delay={46} dur={16} color={C.noun} width={9} />
  </>
);

// ---------- Sahne listesi: süre (sn) ve anlatım (sahne içi başlangıç sn, metin) ----------

const SCENES: {el: React.FC; sec: number; say: [number, string][]}[] = [
  {el: Title, sec: 3, say: [[0, 'Polish has seven cases.'], [1.3, 'This is the first one,\nand the easiest.']]},
  {el: Dictionary, sec: 4, say: [[0, 'Mianownik is the dictionary form:'], [1.7, 'the word exactly as you\nfind it in a dictionary.']]},
  {el: Questions, sec: 4, say: [[0, 'It answers two questions:'], [1.3, 'Kto? Who?'], [2.6, 'and Co? What?']]},
  {el: Subject, sec: 4, say: [[0, 'Use it for the subject,\nthe one doing the action.'], [2.3, 'Kot śpi: the cat is sleeping.']]},
  {el: ToJest, sec: 5, say: [[0, 'And after To jest, this is:'], [1.9, 'To jest kot, to jest kawa,\nto jest okno.']]},
  {el: Gender, sec: 6, say: [[0, 'The ending tells you the gender.'], [1.7, 'A consonant is usually masculine,'], [3.3, '-a is feminine,'], [4.3, '-o or -e is neuter.']]},
  {el: Adjectives, sec: 5, say: [[0, 'Adjectives follow the noun:'], [1.6, 'duży dom, duża kawa, duże okno.']]},
  {el: Summary, sec: 3, say: [[0, "That's Mianownik:\nthe base for every other case."]]},
  {el: Question, sec: 4, say: [[0, 'Your turn: is mleko\nmasculine, feminine or neuter?'], [2.7, 'Tell me in the comments.']]},
  {el: Closing, sec: 3, say: [[0, 'Practice it with the quiz, link in bio.']]},
];

const starts = SCENES.map((_, i) => SCENES.slice(0, i).reduce((t, x) => t + x.sec, 0));
export const MIANOWNIK_DURATION = s(SCENES.reduce((t, x) => t + x.sec, 0));

const captions: Caption[] = SCENES.flatMap((sc, i) =>
  sc.say.map(([from, text], j) => ({from: starts[i] + from, to: starts[i] + (sc.say[j + 1]?.[0] ?? sc.sec), text})),
);

export const Mianownik: React.FC = () => (
  <Paper>
    {SCENES.map(({el: Scene, sec}, i) => (
      <Sequence key={i} name={`${i + 1} ${Scene.name}`} from={s(starts[i])} durationInFrames={s(sec)}>
        <Stage durationInFrames={s(sec)}>
          <Scene />
        </Stage>
      </Sequence>
    ))}
    <PaperCaptions items={captions} fps={FPS} />
  </Paper>
);
