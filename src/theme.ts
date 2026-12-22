// Onaylı görsel format: Beyin/projects/Polish Language/Gorsel Format.md
import {loadFont as loadCaveat} from '@remotion/google-fonts/Caveat';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';

export const caveat = loadCaveat('normal', {weights: ['700'], subsets: ['latin', 'latin-ext']}).fontFamily;
export const inter = loadInter('normal', {weights: ['700', '900'], subsets: ['latin', 'latin-ext']}).fontFamily;

export const C = {
  bg: '#FAFAF7',
  ink: '#1A1A1A',
  adj: '#2B6CB0',
  noun: '#F08C00',
  ok: '#2F9E44',
  bad: '#D64545',
  muted: '#BDBDBD',
};

export const CASE_COLORS: Record<string, string> = {
  Mianownik: '#868E96',
  Biernik: '#7048E8',
  'Dopełniacz': '#1C3D7A',
  Miejscownik: '#1098AD',
  'Narzędnik': '#5C940D',
  Celownik: '#D6336C',
  'Wołacz': '#8D5524',
};

// Kule sırası = Lehçe A1 kitabındaki ders sırası (kullanıcı kararı 2026-12-21).
// Mianownik zemin kat (FLOOR 1); Wołacz kitapta yok, en üstte.
export const TOWER_ORDER = ['Mianownik', 'Narzędnik', 'Biernik', 'Dopełniacz', 'Celownik', 'Miejscownik', 'Wołacz'];

// Instagram arayüzünün kapattığı alanlar
export const SAFE = {top: 220, bottom: 380, right: 140, left: 80};

export const SIZE = {sentence: 96, ending: 120, table: 52, label: 64, caption: 54};
export const FPS = 30;
