import { GameState, MissionOutcome } from '../types/game';
import { CLEAN_DESK_ITEMS } from '../data/cleanDesk';
import { GLOSSARY_ENTRIES } from '../data/glossary';

export const STORAGE_KEY = 'pe_protege_state_v1';

export const INITIAL_STATE: GameState = {
  schemaVersion: 1,
  playerName: '',
  activeRole: 'cidadao',
  sharedDeviceMode: false,
  missionProgress: {},
  cleanDeskFoundIds: [],
  cleanDeskPerfect: false,
  attentionTopics: [],
};

export interface StorageLoadResult {
  state: GameState;
  storageAvailable: boolean;
  notice?: string;
}

const VALID_CLEAN_DESK_IDS = new Set(CLEAN_DESK_ITEMS.map((item) => item.id));
const VALID_GLOSSARY_IDS = new Set(GLOSSARY_ENTRIES.map((entry) => entry.id));

export function sanitizePlayerName(name: unknown): string {
  if (typeof name !== 'string') return '';
  return name.replace(/[<>]/g, '').trim().slice(0, 60);
}

/**
 * Validates and normalizes untrusted JSON / localStorage payloads
 * to prevent malformed state or invalid IDs from breaking the UI.
 */
export function sanitizeGameState(
  raw: unknown,
  validMissionIds?: Set<string>
): GameState {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...INITIAL_STATE };
  }

  const obj = raw as Record<string, unknown>;

  const activeRole = obj.activeRole === 'servidor' ? 'servidor' : 'cidadao';
  const sharedDeviceMode = Boolean(obj.sharedDeviceMode);
  const playerName = sanitizePlayerName(obj.playerName);

  const missionProgress: Record<string, MissionOutcome> = {};
  if (obj.missionProgress && typeof obj.missionProgress === 'object' && !Array.isArray(obj.missionProgress)) {
    for (const [missionId, value] of Object.entries(obj.missionProgress as Record<string, unknown>)) {
      if (missionId === '__proto__' || missionId === 'constructor' || missionId === 'prototype') {
        continue;
      }
      if (validMissionIds && !validMissionIds.has(missionId)) {
        continue;
      }
      if (!value || typeof value !== 'object' || Array.isArray(value)) {
        continue;
      }
      const entry = value as Record<string, unknown>;
      const maxXp = typeof entry.maxXp === 'number' && Number.isFinite(entry.maxXp) && entry.maxXp > 0
        ? Math.min(entry.maxXp, 500)
        : 120;
      const bestXp = typeof entry.bestXp === 'number' && Number.isFinite(entry.bestXp)
        ? Math.max(0, Math.min(entry.bestXp, maxXp))
        : 0;
      const perfect = Boolean(entry.perfect);
      const completedAt =
        typeof entry.completedAt === 'string' && entry.completedAt.length <= 40
          ? entry.completedAt
          : new Date().toISOString();

      missionProgress[missionId] = { bestXp, maxXp, perfect, completedAt };
    }
  }

  const cleanDeskFoundIds = Array.isArray(obj.cleanDeskFoundIds)
    ? Array.from(
        new Set(
          obj.cleanDeskFoundIds.filter(
            (id): id is string => typeof id === 'string' && VALID_CLEAN_DESK_IDS.has(id)
          )
        )
      )
    : [];

  const cleanDeskPerfect =
    Boolean(obj.cleanDeskPerfect) && cleanDeskFoundIds.length === CLEAN_DESK_ITEMS.length;

  const attentionTopics = Array.isArray(obj.attentionTopics)
    ? Array.from(
        new Set(
          obj.attentionTopics.filter(
            (id): id is string => typeof id === 'string' && VALID_GLOSSARY_IDS.has(id)
          )
        )
      )
    : [];

  return {
    schemaVersion: 1,
    playerName,
    activeRole,
    sharedDeviceMode,
    missionProgress,
    cleanDeskFoundIds,
    cleanDeskPerfect,
    attentionTopics,
  };
}

export function loadStateFromStorage(validMissionIds?: Set<string>): StorageLoadResult {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: { ...INITIAL_STATE }, storageAvailable: true };
    }
    const parsed = JSON.parse(raw, (key, value) => {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        return undefined;
      }
      return value;
    });
    return {
      state: sanitizeGameState(parsed, validMissionIds),
      storageAvailable: true,
    };
  } catch (err) {
    const isSecurity = err instanceof DOMException && err.name === 'SecurityError';
    return {
      state: { ...INITIAL_STATE, sharedDeviceMode: isSecurity },
      storageAvailable: !isSecurity,
      notice: isSecurity
        ? 'O navegador bloqueou o armazenamento local. Seu progresso funcionará apenas nesta sessão.'
        : 'Os dados locais anteriores estavam corrompidos e foram reiniciados com segurança.',
    };
  }
}

export function saveStateToStorage(state: GameState): { ok: boolean; error?: string } {
  if (state.sharedDeviceMode) {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors in shared mode
    }
    return { ok: true };
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        'Não foi possível salvar no navegador (armazenamento cheio ou bloqueado). Seu progresso continua ativo apenas nesta aba.',
    };
  }
}

export function clearStateFromStorage(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function serializeStateForExport(state: GameState): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      platform: 'Pernambuco Protege',
      note: 'Cópia local gerada no navegador em formato interoperável (inspirado na LGPD — Art. 18, II e V). Nenhum dado foi enviado a servidores.',
      data: state,
    },
    null,
    2
  );
}
