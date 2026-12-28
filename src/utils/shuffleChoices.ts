import { Choice } from '../types/game';

/**
 * Deterministic hash (FNV-1a 32-bit) so each scene always shuffles its 4 choices
 * consistently across renders while distributing the ideal option evenly across A/B/C/D.
 */
function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function getShuffledChoices(sceneId: string, choices: Choice[]): Choice[] {
  const result = [...choices];
  let seed = hashString(sceneId);

  for (let i = result.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }

  return result;
}
