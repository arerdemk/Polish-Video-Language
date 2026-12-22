// Video: Menü + Biernik (ikinci poproszę videosu, senaryo v1)
// Kaynak: Beyin/projects/Polish Language/Videos/Menu/Menu + Biernik - script.md
// Seslendirme: Beyin/projects/Polish Language/Videos/Menu/Menu - voiceover.md
import React from 'react';
import {Sequence} from 'remotion';
import {Board, Safe, Label, Tick, Phrase, RuleChip, SpeechBubble, BadMark, DrawArrow, Tower, Captions, Caption, Word, usePop, useIn} from '../components';
import {C, inter, caveat, CASE_COLORS, FPS, TOWER_ORDER} from '../theme';

const s = (sec: number) => Math.round(sec * FPS);

// Sahne sınırları (saniye) — ses gelince klip sürelerine göre güncellenecek
const T = {tower: 0, hook: 3, rule: 8, czekolada: 13, szarlotka: 20, same: 24, paczek: 29, summary: 33, quiz: 38, closing: 43, end: 46};
export const MENU_DURATION = s(T.end);

const MENU = ['Gorąca czekolada', 'Szarlotka', 'Sernik', 'Ciastko', 'Pączek'];

const captions: Caption[] = [
  {from: 0, to: 3, text: 'Floor three of the tower: Biernik.'},
  {from: 3, to: 6, text: 'Poproszę… gorąca czekolada… i szarlotka.'},
  {from: 6, to: 8, text: "You read the menu perfectly. That's the problem."},
  {from: 8, to: 10.5, text: 'Menus are written in Mianownik, the dictionary form.'},
  {from: 10.5, to: 13, text: 'But after poproszę, you need Biernik.'},
  {from: 13, to: 15.5, text: 'Feminine changes twice.'},
  {from: 15.5, to: 18.5, text: 'Adjective: -a becomes -ą. Noun: -a becomes -ę.'},
  {from: 18.5, to: 20, text: 'Gorącą czekoladę.'},
  {from: 20, to: 24, text: 'Szarlotka… szarlotkę.'},
  {from: 24, to: 27, text: 'Masculine things and neuter words? Just read them off the menu.'},
  {from: 27, to: 29, text: 'Sernik. Ciastko.'},
  {from: 29, to: 33, text: 'One trap: some food acts alive. Pączek becomes pączka.'},
  {from: 33, to: 35.5, text: 'So: Poproszę gorącą czekoladę i szarlotkę.'},
  {from: 35.5, to: 38, text: 'Save this for your next café.'},
  {from: 38, to: 41, text: 'Your turn. The menu says zimna lemoniada.'},
  {from: 41, to: 43, text: 'What do you say? Write it in the comments.'},
];

// ---------- Menü kartı ----------

const MenuCard: React.FC<{lines: string[]; size?: number; title?: string}> = ({lines, size = 60, title = 'MENU'}) => {
  const p = usePop(0);
  return (
    <div style={{transform: `scale(${0.9 + 0.1 * p})`, opacity: p, background: '#fff', border: `7px solid ${C.ink}`, borderRadius: 32, padding: '26px 56px 30px', minWidth: 560, boxShadow: `0 10px 0 ${C.ink}`}}>
      <div style={{fontFamily: inter, fontWeight: 900, fontSize: 40, letterSpacing: 8, color: C.ink, textAlign: 'center', borderBottom: `4px solid ${C.ink}`, paddingBottom: 10, marginBottom: 12}}>{title}</div>
      {lines.map((l) => (
        <div key={l} style={{fontFamily: caveat, fontWeight: 700, fontSize: size, color: C.ink, lineHeight: 1.25, textAlign: 'center'}}>{l}</div>
      ))}
    </div>
  );
};

// Küçük gri "menüde yazan" etiketi
const MenuSays: React.FC<{text: string}> = ({text}) => {
  const p = useIn(0, 10);
  return (
    <div style={{opacity: p, display: 'flex', alignItems: 'baseline', gap: 24}}>
      <span style={{fontFamily: inter, fontWeight: 900, fontSize: 36, letterSpacing: 4, color: '#fff', background: C.muted, padding: '6px 16px', borderRadius: 10}}>MENU</span>
      <span style={{fontFamily: caveat, fontWeight: 700, fontSize: 84, color: '#888'}}>{text}</span>
    </div>
  );
};

const SameTag: React.FC<{delay?: number}> = ({delay = 0}) => {
  const p = usePop(delay);
  return (
    <span style={{display: 'inline-block', transform: `scale(${p})`, opacity: p, fontFamily: inter, fontWeight: 700, fontSize: 40, color: '#888', border: `4px solid ${C.muted}`, borderRadius: 12, padding: '4px 14px'}}>
      = Mianownik
    </span>
  );
};

// ---------- Sahneler ----------

const TowerIntro: React.FC = () => (
  <Safe>
    <Tower cases={TOWER_ORDER} highlight="Biernik" />
    <Label text="FLOOR 3 · BIERNIK" color={CASE_COLORS.Biernik} delay={s(1.4)} size={60} />
  </Safe>
);

const Hook: React.FC = () => (
  <Safe style={{gap: 50}}>
    <MenuCard lines={MENU} size={56} />
    <SpeechBubble
      typeFrom={8}
      cps={26}
      badAt={s(2.6)}
      parts={[{text: 'Poproszę '}, {text: 'gorąca czekolada', bad: true}, {text: ' i '}, {text: 'szarlotka', bad: true}, {text: '.'}]}
    />
    <Sequence from={s(2.8)} layout="none">
      <div style={{display: 'flex', gap: 30, marginTop: -10}}>
        <BadMark />
        <BadMark delay={6} />
      </div>
    </Sequence>
  </Safe>
);

const Rule: React.FC = () => (
  <Safe style={{gap: 30}}>
    <Label text="MENU = MIANOWNIK" color="#868E96" size={64} />
    <DrawArrow delay={s(2.2)} length={180} color={CASE_COLORS.Biernik} />
    <Sequence from={s(2.6)} layout="none">
      <Phrase words={[{stem: 'Poproszę'}]} size={120} />
    </Sequence>
    <Label text="YOU SAY BIERNIK" color={CASE_COLORS.Biernik} delay={s(3)} size={72} />
    <Sequence from={s(3.4)} layout="none">
      <div style={{fontFamily: inter, fontWeight: 700, fontSize: 52, color: C.ink}}>kogo? co?</div>
    </Sequence>
  </Safe>
);

const Convert: React.FC<{menu: string; words: Word[]; changeAt: number[]; tickAt: number; title: string; chips?: boolean; note?: string}> = ({menu, words, changeAt, tickAt, title, chips, note}) => (
  <Safe style={{gap: 30}}>
    <Label text={title} color={C.ink} size={44} />
    <MenuSays text={menu} />
    <DrawArrow delay={8} length={140} color={CASE_COLORS.Biernik} />
    <Phrase words={[{stem: 'Poproszę'}]} size={100} />
    <Phrase words={words} changeAt={changeAt} size={124} />
    {chips && (
      <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
        <Sequence from={changeAt[0]} layout="none">
          <RuleChip kind="adj" label="adjective" from="a" to="ą" />
        </Sequence>
        <Sequence from={changeAt[1]} layout="none">
          <RuleChip kind="noun" label="noun" from="a" to="ę" />
        </Sequence>
      </div>
    )}
    {note && (
      <Sequence from={changeAt[changeAt.length - 1]} layout="none">
        <div style={{fontFamily: inter, fontWeight: 700, fontSize: 46, color: C.noun}}>{note}</div>
      </Sequence>
    )}
    <Sequence from={tickAt} layout="none">
      <Tick size={100} />
    </Sequence>
  </Safe>
);

const SameRow: React.FC<{text: string; kind: string; delay: number}> = ({text, kind, delay}) => {
  const p = useIn(delay, 10);
  return (
    <div style={{opacity: p, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
      <div style={{fontFamily: inter, fontWeight: 700, fontSize: 40, color: '#888'}}>{kind}</div>
      <span style={{fontFamily: caveat, fontWeight: 700, fontSize: 110, color: C.ink, whiteSpace: 'nowrap'}}>{text}</span>
      <SameTag delay={delay + 12} />
    </div>
  );
};

const Same: React.FC = () => (
  <Safe style={{gap: 50}}>
    <Label text="JUST READ THE MENU" color={C.ink} size={52} />
    <SameRow text="Poproszę sernik" kind="masculine · thing" delay={s(0.6)} />
    <SameRow text="Poproszę ciastko" kind="neuter" delay={s(3)} />
  </Safe>
);

const SUMMARY: {menu: string; say: Word[]}[] = [
  {menu: 'gorąca czekolada', say: [{stem: 'gorąc', neu: 'ą', kind: 'adj'}, {stem: 'czekolad', neu: 'ę', kind: 'noun'}]},
  {menu: 'szarlotka', say: [{stem: 'szarlotk', neu: 'ę', kind: 'noun'}]},
  {menu: 'sernik', say: [{stem: 'sernik'}]},
  {menu: 'ciastko', say: [{stem: 'ciastko'}]},
  {menu: 'pączek', say: [{stem: 'pącz', neu: 'ka', kind: 'noun'}]},
];

const Summary: React.FC = () => (
  <Safe style={{gap: 26}}>
    <div style={{background: '#fff', border: `7px solid ${C.ink}`, borderRadius: 36, padding: '24px 36px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <Phrase words={[{stem: 'Poproszę'}, {stem: 'gorąc', neu: 'ą', kind: 'adj'}, {stem: 'czekolad', neu: 'ę', kind: 'noun'}]} size={76} />
      <Phrase words={[{stem: 'i'}, {stem: 'szarlotk', neu: 'ę.', kind: 'noun'}]} size={76} />
    </div>
    <Sequence from={s(2.2)} layout="none">
      <SummaryTable />
    </Sequence>
  </Safe>
);

const SummaryTable: React.FC = () => {
  const p = useIn(0, 12);
  const cell: React.CSSProperties = {padding: '6px 18px', borderBottom: `3px solid ${C.muted}`};
  return (
    <div style={{opacity: p, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
      <table style={{borderCollapse: 'collapse', background: '#fff', border: `5px solid ${C.ink}`, borderRadius: 20}}>
        <thead>
          <tr style={{fontFamily: inter, fontWeight: 900, fontSize: 32, letterSpacing: 3}}>
            <th style={{...cell, color: '#868E96', textAlign: 'left'}}>MENU</th>
            <th style={{...cell, color: CASE_COLORS.Biernik, textAlign: 'left'}}>POPROSZĘ…</th>
          </tr>
        </thead>
        <tbody>
          {SUMMARY.map((r) => (
            <tr key={r.menu}>
              <td style={{...cell, fontFamily: caveat, fontWeight: 700, fontSize: 54, color: '#888', whiteSpace: 'nowrap'}}>{r.menu}</td>
              <td style={cell}>
                <div style={{display: 'flex', justifyContent: 'flex-start'}}>
                  <Phrase words={r.say} size={56} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{fontFamily: inter, fontWeight: 900, fontSize: 52, color: C.ink}}>Save this 📌</div>
    </div>
  );
};

const Quiz: React.FC = () => (
  <Safe>
    <Label text="YOUR TURN" color={C.ink} />
    <MenuCard lines={['Zimna lemoniada']} size={76} />
    <Phrase words={[{stem: 'Poproszę'}, {stem: '______ ?'}]} size={110} />
    <Sequence from={s(1.5)} layout="none">
      <CommentsCue />
    </Sequence>
  </Safe>
);

const CommentsCue: React.FC = () => {
  const p = usePop(0);
  return (
    <div style={{marginTop: 10, transform: `scale(${p})`, opacity: p, fontFamily: inter, fontWeight: 900, fontSize: 56, color: '#fff', background: CASE_COLORS.Biernik, padding: '18px 34px', borderRadius: 20, textAlign: 'center'}}>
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
  </Safe>
);

// ---------- Video ----------

export const Menu: React.FC = () => {
  const seq = (from: number, to: number, el: React.ReactNode) => (
    <Sequence from={s(from)} durationInFrames={s(to) - s(from)}>
      {el}
    </Sequence>
  );
  return (
    <Board>
      {seq(T.tower, T.hook, <TowerIntro />)}
      {seq(T.hook, T.rule, <Hook />)}
      {seq(T.rule, T.czekolada, <Rule />)}
      {seq(T.czekolada, T.szarlotka, (
        <Convert
          title="FEMININE"
          menu="gorąca czekolada"
          words={[{stem: 'gorąc', old: 'a', neu: 'ą', kind: 'adj'}, {stem: 'czekolad', old: 'a', neu: 'ę', kind: 'noun'}]}
          changeAt={[s(2.5), s(4)]}
          tickAt={s(5.6)}
          chips
        />
      ))}
      {seq(T.szarlotka, T.same, (
        <Convert title="FEMININE NOUN" menu="szarlotka" words={[{stem: 'szarlotk', old: 'a', neu: 'ę', kind: 'noun'}]} changeAt={[s(1.4)]} tickAt={s(2.4)} />
      ))}
      {seq(T.same, T.paczek, <Same />)}
      {seq(T.paczek, T.summary, (
        <Convert title="TRAP" menu="pączek" words={[{stem: 'pącz', old: 'ek', neu: 'ka', kind: 'noun'}]} changeAt={[s(2)]} tickAt={s(3)} note="food that counts as living" />
      ))}
      {seq(T.summary, T.quiz, <Summary />)}
      {seq(T.quiz, T.closing, <Quiz />)}
      {seq(T.closing, T.end, <Closing />)}
      <Captions items={captions} />
    </Board>
  );
};
