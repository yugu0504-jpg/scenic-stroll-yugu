import { PIN_BASE, type PinBase } from './pins';
import { VERSIONS_A } from './versions-a';
import { VERSIONS_B } from './versions-b';
import type { Level, PinVersions, Question } from './types';

export type { Level, Question } from './types';
export type Pin = PinBase & PinVersions;

const ALL: Record<number, PinVersions> = { ...VERSIONS_A, ...VERSIONS_B };

export const PINS: Pin[] = PIN_BASE.map((p) => {
  const v = ALL[p.id];
  if (!v) throw new Error(`Missing reading versions for pin ${p.id}`);
  return { ...p, ...v };
});

export const pinById = (id: number) => PINS.find((p) => p.id === id);

export function textFor(pin: Pin, level: Level): string {
  return level === 'child' ? pin.child : level === 'teen' ? pin.teen : pin.summary;
}

/** Options are written with the right answer first; show them in a fixed, mixed order. */
function shuffled(q: Question, seed: number): Question {
  const order = q.options.map((_, i) => i);
  let x = seed * 9301 + 49297;
  for (let i = order.length - 1; i > 0; i--) {
    x = (x * 9301 + 49297) % 233280;
    const j = Math.floor((x / 233280) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
}

export function questionsFor(pin: Pin, level: Level): Question[] {
  const qs = level === 'child' ? pin.childQuestions : pin.questions;
  return qs.map((q, i) => shuffled(q, pin.id * 7 + i * 3 + (level === 'child' ? 1 : 0)));
}
