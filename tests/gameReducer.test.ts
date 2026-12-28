import { describe, it, expect } from 'vitest';
import { deriveProgress, gameReducer, getLevelForXp } from '../src/state/gameReducer';
import { INITIAL_STATE } from '../src/state/storage';
import { MISSIONS } from '../src/data/missions';
import { CLEAN_DESK_ITEMS } from '../src/data/cleanDesk';
import { GLOSSARY_ENTRIES } from '../src/data/glossary';
import { getShuffledChoices } from '../src/utils/shuffleChoices';

describe('gameReducer and pedagogical quality guarantees', () => {
  it('starts at level 1 with 0 XP and balanced unique missions per role', () => {
    const progress = deriveProgress(INITIAL_STATE, MISSIONS);
    expect(progress.totalXp).toBe(0);
    expect(progress.level.level).toBe(1);
    expect(progress.unlockedBadgeIds).toEqual([]);
    expect(MISSIONS.filter((m) => m.role === 'cidadao').length).toBeGreaterThanOrEqual(25);
    expect(MISSIONS.filter((m) => m.role === 'servidor').length).toBeGreaterThanOrEqual(25);
    expect(new Set(MISSIONS.map((m) => m.id)).size).toBe(MISSIONS.length);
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

    state = gameReducer(state, {
      type: 'COMPLETE_MISSION',
      missionId: 'capital-cidadao-expresso',
      earnedXp: 60,
      maxXp: 120,
      attentionTopicIds: [],
    });
    expect(deriveProgress(state, MISSIONS).totalXp).toBe(100);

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

    for (const item of CLEAN_DESK_ITEMS) {
      state = gameReducer(state, {
        type: 'FIND_CLEAN_DESK_ITEM',
        itemId: item.id,
        mistakesMade: 0,
      });
    }

    progress = deriveProgress(state, MISSIONS);
    expect(progress.unlockedBadgeIds).toContain('olho-de-lince');
    expect(progress.totalXp).toBe(240 + 260);
    expect(progress.level.level).toBe(3);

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

  it('enforces 100% unique challenges, >= 4 balanced options, negative XP on wrong answers, and distributed shuffle', () => {
    const glossaryIds = new Set(GLOSSARY_ENTRIES.map((g) => g.id));
    const narratives = new Set<string>();
    const idealPositions = new Set<number>();

    let idealLenSum = 0;
    let idealCount = 0;
    let distractorLenSum = 0;
    let distractorCount = 0;

    for (const mission of MISSIONS) {
      expect(mission.scenes.length).toBe(3);
      for (const scene of mission.scenes) {
        // Every challenge must be unique
        expect(narratives.has(scene.narrative)).toBe(false);
        narratives.add(scene.narrative);

        // At least 4 choices per question
        expect(scene.choices.length).toBeGreaterThanOrEqual(4);

        const shuffled = getShuffledChoices(scene.id, scene.choices);
        const idealIndex = shuffled.findIndex((c) => c.quality === 'ideal');
        expect(idealIndex).toBeGreaterThanOrEqual(0);
        idealPositions.add(idealIndex);

        for (const choice of scene.choices) {
          expect(glossaryIds.has(choice.glossaryTopicId)).toBe(true);
          if (choice.quality === 'risky') {
            expect(choice.xp).toBeLessThan(0);
          }
          if (choice.quality === 'ideal') {
            idealLenSum += choice.label.length;
            idealCount += 1;
          } else {
            distractorLenSum += choice.label.length;
            distractorCount += 1;
          }
        }
      }
    }

    // Ideal answer must appear across all 4 positions (A, B, C, D)
    expect(idealPositions.size).toBe(4);

    // Ideal option must NOT be systematically much longer than distractors
    const avgIdealLen = idealLenSum / idealCount;
    const avgDistractorLen = distractorLenSum / distractorCount;
    expect(avgIdealLen).toBeLessThanOrEqual(avgDistractorLen * 1.15);

    for (const item of CLEAN_DESK_ITEMS) {
      expect(glossaryIds.has(item.glossaryTopicId)).toBe(true);
    }
  });
});
