import { describe, it, expect } from 'vitest';
import { deriveProgress, gameReducer, getLevelForXp } from '../src/state/gameReducer';
import { INITIAL_STATE } from '../src/state/storage';
import { MISSIONS } from '../src/data/missions';
import { CLEAN_DESK_ITEMS } from '../src/data/cleanDesk';
import { GLOSSARY_ENTRIES } from '../src/data/glossary';

describe('gameReducer and deterministic progression', () => {
  it('starts at level 1 with 0 XP and no badges, with 200 citizen + 200 servant missions', () => {
    const progress = deriveProgress(INITIAL_STATE, MISSIONS);
    expect(progress.totalXp).toBe(0);
    expect(progress.level.level).toBe(1);
    expect(progress.unlockedBadgeIds).toEqual([]);
    expect(MISSIONS.filter((m) => m.role === 'cidadao').length).toBe(200);
    expect(MISSIONS.filter((m) => m.role === 'servidor').length).toBe(200);
    expect(new Set(MISSIONS.map((m) => m.id)).size).toBe(400);
    expect(progress.maxPossibleXp).toBe(400 * 120 + 260);
  });

  it('keeps best XP on replay and never double-counts XP', () => {
    let state = gameReducer(INITIAL_STATE, {
      type: 'COMPLETE_MISSION',
      missionId: 'capital-cidadao-expresso',
      earnedXp: 100,
      maxXp: 120,
      attentionTopicIds: ['seg-phishing'],
    });

    expect(deriveProgress(state, MISSIONS).totalXp).toBe(100);
    expect(state.attentionTopics).toEqual(['seg-phishing']);

    // Replay with lower score must not lower bestXp or double-count
    state = gameReducer(state, {
      type: 'COMPLETE_MISSION',
      missionId: 'capital-cidadao-expresso',
      earnedXp: 60,
      maxXp: 120,
      attentionTopicIds: [],
    });
    expect(deriveProgress(state, MISSIONS).totalXp).toBe(100);

    // Replay with perfect score upgrades bestXp to 120 (delta +20) and unlocks nota-dez
    state = gameReducer(state, {
      type: 'COMPLETE_MISSION',
      missionId: 'capital-cidadao-expresso',
      earnedXp: 120,
      maxXp: 120,
      attentionTopicIds: [],
    });
    const progress = deriveProgress(state, MISSIONS);
    expect(progress.totalXp).toBe(120);
    expect(progress.unlockedBadgeIds).toContain('primeiro-passo');
    expect(progress.unlockedBadgeIds).toContain('nota-dez');
  });

  it('unlocks regional, multi-role, clean-desk, and 600 XP badges deterministically', () => {
    let state = INITIAL_STATE;

    // Complete all capital missions (1 cidadao + 1 servidor)
    state = gameReducer(state, {
      type: 'COMPLETE_MISSION',
      missionId: 'capital-cidadao-expresso',
      earnedXp: 120,
      maxXp: 120,
      attentionTopicIds: [],
    });
    state = gameReducer(state, {
      type: 'COMPLETE_MISSION',
      missionId: 'capital-servidor-palacio',
      earnedXp: 120,
      maxXp: 120,
      attentionTopicIds: [],
    });

    let progress = deriveProgress(state, MISSIONS);
    expect(progress.unlockedBadgeIds).toContain('selo-marco-zero');
    expect(progress.unlockedBadgeIds).toContain('visao-completa');
    expect(progress.level.level).toBe(2);

    // Complete all 5 Clean Desk items with 0 mistakes
    for (const item of CLEAN_DESK_ITEMS) {
      state = gameReducer(state, {
        type: 'FIND_CLEAN_DESK_ITEM',
        itemId: item.id,
        mistakesMade: 0,
      });
    }

    progress = deriveProgress(state, MISSIONS);
    expect(progress.unlockedBadgeIds).toContain('olho-de-lince');
    expect(progress.totalXp).toBe(240 + 260); // 500 XP -> Level 3
    expect(progress.level.level).toBe(3);

    // Complete 3 more missions to cross 600 XP
    for (const id of [
      'agreste-cidadao-feira',
      'agreste-servidor-upa',
      'sertao-cidadao-transparencia',
    ]) {
      state = gameReducer(state, {
        type: 'COMPLETE_MISSION',
        missionId: id,
        earnedXp: 120,
        maxXp: 120,
        attentionTopicIds: [],
      });
    }

    progress = deriveProgress(state, MISSIONS);
    expect(progress.totalXp).toBe(860);
    expect(progress.unlockedBadgeIds).toContain('forca-do-agreste');
    expect(progress.unlockedBadgeIds).toContain('guardiao-de-pe');
    expect(getLevelForXp(850).level).toBe(5);
  });

  it('maintains referential integrity between missions, clean desk, and glossary', () => {
    const glossaryIds = new Set(GLOSSARY_ENTRIES.map((g) => g.id));

    for (const mission of MISSIONS) {
      expect(mission.scenes.length).toBe(3);
      for (const scene of mission.scenes) {
        expect(scene.choices.length).toBeGreaterThanOrEqual(2);
        for (const choice of scene.choices) {
          expect(glossaryIds.has(choice.glossaryTopicId)).toBe(true);
        }
      }
    }

    for (const item of CLEAN_DESK_ITEMS) {
      expect(glossaryIds.has(item.glossaryTopicId)).toBe(true);
    }
  });
});
