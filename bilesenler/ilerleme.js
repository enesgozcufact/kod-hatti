import { useSyncExternalStore } from 'react';

// Biten dersler tarayıcıda saklanır: { rest: 4 } = REST dersinde 4 doğru tahmin
const ANAHTAR = 'kod-hatti';
const dinleyiciler = new Set();
let yedek = '{}';                                // tarayıcı saklamaya izin vermezse

function oku() {
  try { return localStorage.getItem(ANAHTAR) || yedek; } catch { return yedek; }
}

function dinle(haberVer) {
  dinleyiciler.add(haberVer);
  return () => dinleyiciler.delete(haberVer);
}

export function kaydet(slug, dogru) {
  const eski = JSON.parse(oku());
  yedek = JSON.stringify({ ...eski, [slug]: Math.max(dogru, eski[slug] ?? 0) });
  try { localStorage.setItem(ANAHTAR, yedek); } catch { /* yedek kullanılır */ }
  dinleyiciler.forEach((haberVer) => haberVer());
}

export function useIlerleme() {
  return JSON.parse(useSyncExternalStore(dinle, oku, () => '{}'));
}
