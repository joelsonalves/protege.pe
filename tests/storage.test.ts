import { describe, it, expect, beforeEach } from 'vitest';
import {
  clearStateFromStorage,
  INITIAL_STATE,
  loadStateFromStorage,
  sanitizeGameState,
  saveStateToStorage,
  serializeStateForExport,
  STORAGE_KEY,
} from '../src/state/storage';
import { MISSIONS } from '../src/data/missions';

const VALID_MISSION_IDS = new Set(MISSIONS.map((m) => m.id));

describe('storage persistence and privacy hardening', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('saves and loads valid state round-trip', () => {
    const sample = {
      ...INITIAL_STATE,
      playerName: 'Joelson',
      activeRole: 'servidor' as const,
      cleanDeskFoundIds: ['postit-senha'],
    };

    const saveRes = saveStateToStorage(sample);
    expect(saveRes.ok).toBe(true);

    const loaded = loadStateFromStorage(VALID_MISSION_IDS);
    expect(loaded.storageAvailable).toBe(true);
    expect(loaded.state.playerName).toBe('Joelson');
    expect(loaded.state.activeRole).toBe('servidor');
    expect(loaded.state.cleanDeskFoundIds).toEqual(['postit-senha']);
  });

  it('recovers safely from corrupted JSON in localStorage', () => {
    window.localStorage.setItem(STORAGE_KEY, '{corrupted-json');
    const loaded = loadStateFromStorage(VALID_MISSION_IDS);
    expect(loaded.state).toEqual(INITIAL_STATE);
    expect(loaded.notice).toBeTruthy();
  });

  it('sanitizes untrusted payloads, clamps name, and drops unknown IDs', () => {
    const dirty = {
      playerName: '<script>alert(1)</script> ' + 'A'.repeat(100),
      activeRole: 'admin',
      missionProgress: {
        'unknown-mission': { bestXp: 999, maxXp: 120, perfect: true },
        'capital-cidadao-expresso': { bestXp: 999, maxXp: 120, perfect: true },
      },
      cleanDeskFoundIds: ['postit-senha', 'fake-item'],
      attentionTopics: ['seg-phishing', 'fake-topic'],
    };

    const clean = sanitizeGameState(dirty, VALID_MISSION_IDS);
    expect(clean.activeRole).toBe('cidadao');
    expect(clean.playerName.length).toBeLessThanOrEqual(60);
    expect(clean.playerName).not.toContain('<');
    expect(Object.keys(clean.missionProgress)).toEqual(['capital-cidadao-expresso']);
    expect(clean.missionProgress['capital-cidadao-expresso'].bestXp).toBe(120);
    expect(clean.cleanDeskFoundIds).toEqual(['postit-senha']);
    expect(clean.attentionTopics).toEqual(['seg-phishing']);
  });

  it('removes localStorage data immediately when sharedDeviceMode is enabled', () => {
    saveStateToStorage({ ...INITIAL_STATE, playerName: 'Maria' });
    expect(window.localStorage.getItem(STORAGE_KEY)).not.toBeNull();

    saveStateToStorage({ ...INITIAL_STATE, playerName: 'Maria', sharedDeviceMode: true });
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('clears storage and exports valid LGPD portability JSON', () => {
    saveStateToStorage({ ...INITIAL_STATE, playerName: 'Recife' });
    clearStateFromStorage();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();

    const exported = JSON.parse(serializeStateForExport(INITIAL_STATE));
    expect(exported.platform).toBe('Pernambuco Protege');
    expect(exported.data.schemaVersion).toBe(1);
  });
});
