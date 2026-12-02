import type { GuideSection } from '../types';

/**
 * Guías de gramática de cada línea. Solo se leen en la pantalla Guía, así que cada una va en
 * su propio fichero (guides/<id>.ts) y se descarga al abrirla.
 */
const GUIDES: Record<string, () => Promise<{ default: GuideSection[] }>> = {
  u1: () => import('./guides/u1'),
  u2: () => import('./guides/u2'),
  u3: () => import('./guides/u3'),
  u4: () => import('./guides/u4'),
  u5: () => import('./guides/u5'),
  u6: () => import('./guides/u6'),
  u7: () => import('./guides/u7'),
  u8: () => import('./guides/u8'),
  u9: () => import('./guides/u9'),
  u10: () => import('./guides/u10'),
  u11: () => import('./guides/u11'),
  u12: () => import('./guides/u12'),
  u13: () => import('./guides/u13'),
  u14: () => import('./guides/u14'),
  u15: () => import('./guides/u15'),
  u16: () => import('./guides/u16'),
  u17: () => import('./guides/u17'),
  u18: () => import('./guides/u18'),
  u19: () => import('./guides/u19'),
  u20: () => import('./guides/u20'),
  u21: () => import('./guides/u21'),
  u22: () => import('./guides/u22'),
  u23: () => import('./guides/u23'),
  u24: () => import('./guides/u24'),
  u25: () => import('./guides/u25'),
  u26: () => import('./guides/u26'),
  u27: () => import('./guides/u27'),
  u28: () => import('./guides/u28'),
};

export const hasGuide = (unitId: string) => unitId in GUIDES;

export async function loadGuide(unitId: string): Promise<GuideSection[]> {
  const load = GUIDES[unitId];
  return load ? (await load()).default : [];
}
