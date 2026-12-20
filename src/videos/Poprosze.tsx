// Video: Poproszę + Biernik (senaryo v3, sadece Biernik)
// Kaynak: Beyin/projects/Polish Language/Videos/Poprosze/Poprosze + Biernik - script.md
import React from 'react';
import {Sequence} from 'remotion';
import {Board, Safe, Label, Tick, Phrase, RuleChip, StickFigure, SpeechBubble, BadMark, DrawArrow, CaseTable, Countdown, Tower, Captions, Caption, Word, usePop} from '../components';
import {C, inter, caveat, CASE_COLORS, FPS} from '../theme';

const s = (sec: number) => Math.round(sec * FPS);

// Sahne sınırları (saniye) — ses gelince klip sürelerine göre güncellenecek
const T = {hook: 0, trigger: 7, kanapka: 12, herbata: 20, sentence: 25, table: 30, quiz: 38, closing: 44, end: 47};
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
  {from: 0, to: 4, text: 'Poproszę… duża kanapka… i duża herbata.'},
  {from: 4, to: 7, text: "They'll understand you. But it's not Polish yet."},
  {from: 7, to: 9.5, text: '"Poproszę" means "I\'d like". It\'s a trigger.'},
  {from: 9.5, to: 12, text: 'Whatever you order after it goes into Biernik.'},
  {from: 12, to: 14.5, text: 'Feminine words change twice.'},
  {from: 14.5, to: 18, text: 'The adjective: -a becomes -ą. The noun: -a becomes -ę.'},
  {from: 18, to: 20, text: 'Duża kanapka… dużą kanapkę.'},
  {from: 20, to: 25, text: 'Same with the tea. Duża herbata… dużą herbatę.'},
  {from: 25, to: 30, text: 'So: Poproszę dużą kanapkę i dużą herbatę.'},
  {from: 30, to: 33, text: "Here's all of Biernik singular. Save it."},
  {from: 33, to: 35.5, text: 'Things and neuter words: no change.'},
  {from: 35.5, to: 38, text: 'People and animals: -ego and -a. Feminine: -ą and -ę.'},
  {from: 38, to: 41.5, text: 'Your turn. A small coffee. Mała kawa. Poproszę…?'},
  {from: 42, to: 44, text: 'Poproszę małą kawę.'},
];

// ---------- Sahneler ----------

const Hook: React.FC = () => (
  <Safe style={{justifyContent: 'flex-start', paddingTop: 40}}>
    <SpeechBubble
      typeFrom={8}
      badAt={s(4)}
      parts={[{text: 'Poproszę '}, {text: 'duża kanapka', bad: true}, {text: ' i '}, {text: 'duża herbata', bad: true}, {text: '.'}]}
    />
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 60, marginTop: 40}}>
      <StickFigure />
      <Sequence from={s(4)} layout="none">
        <div style={{display: 'flex', gap: 30, marginBottom: 120}}>
          <BadMark />
          <BadMark delay={6} />
        </div>
      </Sequence>
    </div>
  </Safe>
);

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

const TriggerButton: React.FC = () => {
  const p = usePop(0);
  return (
    <div style={{transform: `scale(${p})`, border: `8px solid ${C.ink}`, borderRadius: 30, padding: '20px 50px', background: '#fff', boxShadow: `0 12px 0 ${C.ink}`}}>
      <span style={{fontFamily: caveat, fontWeight: 700, fontSize: 130, color: C.ink}}>Poproszę</span>
    </div>
  );
};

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

const ex = (parts: Word[]) => <Phrase words={parts} size={56} />;

const Table: React.FC = () => (
  <Safe style={{gap: 0}}>
    <CaseTable
      caseName="Biernik"
      focus={2}
      dimAt={s(5.5)}
      cols={[
        {title: 'MASC.', sub: 'person / animal', adj: '-ego', noun: '-a', adjKind: 'adj', nounKind: 'noun'},
        {title: 'MASC.', sub: 'thing', adj: 'no change', noun: 'no change', same: true},
        {title: 'FEM.', sub: '', adj: '-ą', noun: '-ę', adjKind: 'adj', nounKind: 'noun'},
        {title: 'NEUTER', sub: '', adj: 'no change', noun: 'no change', same: true},
      ]}
      examples={[
        ex([{stem: 'Znam'}, {stem: 'mił', neu: 'ego', kind: 'adj'}, {stem: 'kelner', neu: 'a.', kind: 'noun'}]),
        ex([{stem: 'Poproszę'}, {stem: 'duży'}, {stem: 'sok.'}]),
        ex([{stem: 'Poproszę'}, {stem: 'duż', neu: 'ą', kind: 'adj'}, {stem: 'kanapk', neu: 'ę.', kind: 'noun'}]),
        ex([{stem: 'Poproszę'}, {stem: 'zimne'}, {stem: 'piwo.'}]),
      ]}
    />
    <Sequence from={s(4)} layout="none">
      <div style={{marginTop: 24, fontFamily: inter, fontWeight: 900, fontSize: 56, color: C.ink}}>Save this 📌</div>
    </Sequence>
  </Safe>
);

const Quiz: React.FC = () => {
  const answerAt = s(4);
  return (
    <Safe>
      <Label text="YOUR TURN" color={C.ink} />
      <div style={{fontFamily: caveat, fontWeight: 700, fontSize: 70, color: '#666'}}>(mała kawa)</div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 30}}>
        <Phrase words={[{stem: 'Poproszę'}]} size={110} />
        <Sequence from={answerAt} layout="none">
          <Phrase words={[{stem: 'mał', neu: 'ą', kind: 'adj'}, {stem: 'kaw', neu: 'ę', kind: 'noun'}]} size={110} />
        </Sequence>
        <QuizBlank hideAt={answerAt} />
      </div>
      <div style={{height: 220, display: 'flex', alignItems: 'center'}}>
        <Countdown from={s(0.8)} seconds={3} />
        <Sequence from={answerAt + 10} layout="none">
          <Tick size={130} />
        </Sequence>
      </div>
    </Safe>
  );
};

const QuizBlank: React.FC<{hideAt: number}> = ({hideAt}) => (
  <Sequence durationInFrames={hideAt} layout="none">
    <span style={{fontFamily: caveat, fontWeight: 700, fontSize: 110, color: C.ink}}>______ ?</span>
  </Sequence>
);

const Closing: React.FC = () => (
  <Safe>
    <Tower cases={['Mianownik', 'Biernik', 'Dopełniacz', 'Miejscownik', 'Narzędnik', 'Celownik', 'Wołacz']} highlight="Biernik" />
    <div style={{fontFamily: inter, fontWeight: 900, fontSize: 58, color: C.ink, textAlign: 'center', lineHeight: 1.15, marginTop: 20}}>
      Don't memorize Polish.
      <br />
      Understand it.
    </div>
    <div style={{fontFamily: inter, fontWeight: 700, fontSize: 40, color: C.ink, background: '#fff', border: `4px solid ${C.ink}`, borderRadius: 14, padding: '10px 22px'}}>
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
      {seq(T.hook, T.trigger, <Hook />)}
      {seq(T.trigger, T.kanapka, <Trigger />)}
      {seq(T.kanapka, T.herbata, <Change words={dużaKanapka} title="FEMININE" adjAt={s(2.5)} nounAt={s(4)} tickAt={s(6.2)} chips />)}
      {seq(T.herbata, T.sentence, <Change words={dużaHerbata} title="SAME WITH THE TEA" adjAt={s(1.8)} nounAt={s(2.6)} tickAt={s(3.4)} />)}
      {seq(T.sentence, T.table, <Sentence />)}
      {seq(T.table, T.quiz, <Table />)}
      {seq(T.quiz, T.closing, <Quiz />)}
      {seq(T.closing, T.end, <Closing />)}
      <Captions items={captions} />
    </Board>
  );
};
