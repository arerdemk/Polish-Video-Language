// Video: Poproszę + Biernik (senaryo v4, sadece Biernik ve poproszę)
// Kaynak: Beyin/projects/Polish Language/Videos/Poprosze/Poprosze + Biernik - script.md
import React from 'react';
import {Sequence} from 'remotion';
import {Board, Safe, Label, Tick, Phrase, RuleChip, StickFigure, SpeechBubble, BadMark, DrawArrow, CaseTable, Tower, Captions, Caption, Word, usePop} from '../components';
import {C, inter, caveat, CASE_COLORS, FPS} from '../theme';

const s = (sec: number) => Math.round(sec * FPS);

// Kule sırası: Mianownik zemin kat, Wołacz en üstte
export const TOWER_ORDER = ['Mianownik', 'Biernik', 'Dopełniacz', 'Miejscownik', 'Narzędnik', 'Celownik', 'Wołacz'];

// Sahne sınırları (saniye) — ses gelince klip sürelerine göre güncellenecek
const T = {tower: 0, hook: 3, trigger: 9, kanapka: 14, herbata: 21, sentence: 26, table: 30, quiz: 38, closing: 43, end: 46};
export const POPROSZE_DURATION = s(T.end);

const dużaKanapka: Word[] = [
  {stem: 'duż', old: 'a', neu: 'ą', kind: 'adj'},
  {stem: 'kanapk', old: 'a', neu: 'ę', kind: 'noun'},
];
const dużaHerbata: Word[] = [
  {stem: 'duż', old: 'a', neu: 'ą', kind: 'adj'},
  {stem: 'herbat', old: 'a', neu: 'ę', kind: 'noun'},
];

const captions: Caption[] = [
  {from: 0, to: 3, text: 'Floor two of the tower: Biernik.'},
  {from: 3, to: 6, text: 'Poproszę… duża kanapka… i duża herbata.'},
  {from: 6, to: 9, text: "They'll understand you. But it's not Polish yet."},
  {from: 9, to: 11.5, text: '"Poproszę" means "I\'d like". It\'s a trigger.'},
  {from: 11.5, to: 14, text: 'Whatever you order after it goes into Biernik.'},
  {from: 14, to: 16.5, text: 'Feminine words change twice.'},
  {from: 16.5, to: 19.5, text: 'The adjective: -a becomes -ą. The noun: -a becomes -ę.'},
  {from: 19.5, to: 21, text: 'Duża kanapka… dużą kanapkę.'},
  {from: 21, to: 26, text: 'Same with the tea. Duża herbata… dużą herbatę.'},
  {from: 26, to: 30, text: 'So: Poproszę dużą kanapkę i dużą herbatę.'},
  {from: 30, to: 32.5, text: "Here's all of Biernik singular. Save it."},
  {from: 32.5, to: 35, text: 'Masculine people and animals: -ego and -a. Feminine: -ą and -ę.'},
  {from: 35, to: 38, text: 'Masculine things and neuter words look the same as in the dictionary.'},
  {from: 38, to: 40.5, text: 'Your turn. A small coffee. Mała kawa.'},
  {from: 40.5, to: 43, text: 'How do you order it? Write it in the comments.'},
];

// ---------- Sahneler ----------

const TowerIntro: React.FC = () => (
  <Safe>
    <Tower cases={TOWER_ORDER} highlight="Biernik" />
    <Label text="FLOOR 2 · BIERNIK" color={CASE_COLORS.Biernik} delay={s(1.4)} size={60} />
  </Safe>
);

const Hook: React.FC = () => (
  <Safe style={{justifyContent: 'flex-start', paddingTop: 40}}>
    <SpeechBubble
      typeFrom={6}
      cps={26}
      badAt={s(3)}
      parts={[{text: 'Poproszę '}, {text: 'duża kanapka', bad: true}, {text: ' i '}, {text: 'duża herbata', bad: true}, {text: '.'}]}
    />
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 60, marginTop: 40}}>
      <StickFigure />
      <Sequence from={s(3)} layout="none">
        <div style={{display: 'flex', gap: 30, marginBottom: 120}}>
          <BadMark />
          <BadMark delay={6} />
        </div>
      </Sequence>
    </div>
  </Safe>
);

const TriggerButton: React.FC = () => {
  const p = usePop(0);
  return (
    <div style={{transform: `scale(${p})`, border: `8px solid ${C.ink}`, borderRadius: 30, padding: '20px 50px', background: '#fff', boxShadow: `0 12px 0 ${C.ink}`}}>
      <span style={{fontFamily: caveat, fontWeight: 700, fontSize: 130, color: C.ink}}>Poproszę</span>
    </div>
  );
};

const Trigger: React.FC = () => (
  <Safe>
    <TriggerButton />
    <DrawArrow delay={20} length={220} color={CASE_COLORS.Biernik} />
    <Label text="BIERNIK" color={CASE_COLORS.Biernik} delay={38} size={96} />
    <Sequence from={55} layout="none">
      <div style={{fontFamily: inter, fontWeight: 700, fontSize: 52, color: C.ink}}>kogo? co?</div>
    </Sequence>
  </Safe>
);

const Change: React.FC<{words: Word[]; title: string; adjAt: number; nounAt: number; tickAt: number; chips?: boolean}> = ({words, title, adjAt, nounAt, tickAt, chips}) => (
  <Safe>
    <Label text={title} color={C.ink} size={44} />
    <Phrase words={words} changeAt={[adjAt, nounAt]} size={130} />
    {chips && (
      <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 20}}>
        <Sequence from={adjAt} layout="none">
          <RuleChip kind="adj" label="adjective" from="a" to="ą" />
        </Sequence>
        <Sequence from={nounAt} layout="none">
          <RuleChip kind="noun" label="noun" from="a" to="ę" />
        </Sequence>
      </div>
    )}
    <Sequence from={tickAt} layout="none">
      <Tick />
    </Sequence>
  </Safe>
);

const Sentence: React.FC = () => (
  <Safe>
    <div style={{background: '#fff', border: `7px solid ${C.ink}`, borderRadius: 40, padding: '40px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
      <Phrase words={[{stem: 'Poproszę'}]} size={104} />
      <Phrase words={[{stem: 'duż', neu: 'ą', kind: 'adj'}, {stem: 'kanapk', neu: 'ę', kind: 'noun'}]} size={104} />
      <Phrase words={[{stem: 'i'}, {stem: 'duż', neu: 'ą', kind: 'adj'}, {stem: 'herbat', neu: 'ę.', kind: 'noun'}]} size={104} />
    </div>
    <Tick delay={12} size={130} />
  </Safe>
);

const Table: React.FC = () => (
  <Safe style={{gap: 0}}>
    <CaseTable
      caseName="Biernik"
      focus={2}
      dimAt={s(5.5)}
      cols={[
        {title: 'MASC.', sub: 'person / animal', adj: '-ego', noun: '-a'},
        {title: 'MASC.', sub: 'thing', adj: '-y / -i', noun: '-ø', asMianownik: true},
        {title: 'FEM.', sub: '', adj: '-ą', noun: '-ę'},
        {title: 'NEUTER', sub: '', adj: '-e', noun: '-o / -e / -ę / -um', asMianownik: true},
      ]}
    />
    <Sequence from={s(3)} layout="none">
      <div style={{marginTop: 30, fontFamily: inter, fontWeight: 900, fontSize: 56, color: C.ink}}>Save this 📌</div>
    </Sequence>
  </Safe>
);

const Quiz: React.FC = () => (
  <Safe>
    <Label text="YOUR TURN" color={C.ink} />
    <div style={{fontFamily: caveat, fontWeight: 700, fontSize: 70, color: '#666'}}>(mała kawa)</div>
    <Phrase words={[{stem: 'Poproszę'}, {stem: '______ ?'}]} size={110} />
    <Sequence from={s(1.5)} layout="none">
      <CommentsCue />
    </Sequence>
  </Safe>
);

const CommentsCue: React.FC = () => {
  const p = usePop(0);
  return (
    <div style={{marginTop: 30, transform: `scale(${p})`, opacity: p, fontFamily: inter, fontWeight: 900, fontSize: 56, color: '#fff', background: CASE_COLORS.Biernik, padding: '18px 34px', borderRadius: 20, textAlign: 'center'}}>
      Write it in the comments 👇
    </div>
  );
};

const Closing: React.FC = () => (
  <Safe>
    <div style={{fontFamily: inter, fontWeight: 900, fontSize: 72, color: C.ink, textAlign: 'center', lineHeight: 1.15}}>
      Don't memorize Polish.
      <br />
      Understand it.
    </div>
    <div style={{fontFamily: inter, fontWeight: 700, fontSize: 44, color: C.ink, background: '#fff', border: `4px solid ${C.ink}`, borderRadius: 14, padding: '12px 24px'}}>
      Comment <span style={{color: CASE_COLORS.Biernik, fontWeight: 900}}>TOWER</span> for the full table
    </div>
  </Safe>
);

// ---------- Video ----------

export const Poprosze: React.FC = () => {
  const seq = (from: number, to: number, el: React.ReactNode) => (
    <Sequence from={s(from)} durationInFrames={s(to) - s(from)}>
      {el}
    </Sequence>
  );
  return (
    <Board>
      {seq(T.tower, T.hook, <TowerIntro />)}
      {seq(T.hook, T.trigger, <Hook />)}
      {seq(T.trigger, T.kanapka, <Trigger />)}
      {seq(T.kanapka, T.herbata, <Change words={dużaKanapka} title="FEMININE" adjAt={s(2.5)} nounAt={s(4)} tickAt={s(5.8)} chips />)}
      {seq(T.herbata, T.sentence, <Change words={dużaHerbata} title="SAME WITH THE TEA" adjAt={s(1.8)} nounAt={s(2.6)} tickAt={s(3.4)} />)}
      {seq(T.sentence, T.table, <Sentence />)}
      {seq(T.table, T.quiz, <Table />)}
      {seq(T.quiz, T.closing, <Quiz />)}
      {seq(T.closing, T.end, <Closing />)}
      <Captions items={captions} />
    </Board>
  );
};
