# video-studio

Polish Language Reels için Remotion şablonları. Notlar ve senaryolar Beyin'de:
`Beyin/projects/Polish Language Video/` (Proje Plani, Kurallar, Videos/). Proje özeti: PLAN.md.

- Görsel format: `src/theme.ts` (onaylı formatın kod hali)
- Ortak parçalar: `src/components.tsx` (kelime/ek değişimi, tablo, quiz, kule, altyazı)
- Kağıt çizimi görünümü: `src/paper.tsx` (kağıt, el çizimi çizgi, el yazısı, küçük çizimler)
- Her video: `src/videos/<Ad>.tsx` (sadece metin, ek ve zamanlama)

Önizleme stüdyosu: `npm run studio`
Video üret: `npx remotion render src/index.ts Poprosze out/Poprosze.mp4`
