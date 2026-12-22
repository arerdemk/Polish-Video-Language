# Polish Language Video · Plan

Instagram Reels series that teaches the 7 Polish cases. Narration in English, examples in Polish.
Companion quiz site: https://github.com/arerdemk/polish-quiz

## Format
- One short video per case; simple, hand-drawn-on-paper look.
- Built with Remotion: shared look in `src/theme.ts`, parts in `src/components.tsx`, hand-drawn paper parts in `src/paper.tsx`, each video is `src/videos/<Name>.tsx`.
- Voice: AI voice. Claude writes the lines, the owner records clips in ElevenLabs (`01.mp3`, `02.mp3`…), Claude times the scenes to them.
- Closing line points to the quiz: "Practice it with the quiz, link in bio."

## Rules
- No "case tower" / floor numbers anywhere (old tower parts in the template are not used).
- All Polish needs a native-speaker check before publishing.

## Order
Video order: Mianownik → Biernik → Dopełniacz → Narzędnik → Miejscownik → Celownik → Wołacz.
Quiz site order: Mianownik → Narzędnik → Biernik → Dopełniacz (open question whether videos follow it).

## Status
| # | Case | Status |
|---|---|---|
| 1 | Mianownik | Script approved; silent preview built (`Mianownik.tsx`); waiting for voice clips `01.mp3`–`10.mp3` |
| 2 | Biernik | Older drafts here: `Poprosze.tsx`, `Menu.tsx` (contain tower parts, to be reworked) |
