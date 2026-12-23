import { DerivedProgress, GameState, LevelInfo, Mission, Role } from '../types/game';
import { BADGES, LEVELS } from '../data/badges';
import {
  CLEAN_DESK_ITEMS,
  CLEAN_DESK_PERFECT_BONUS,
  CLEAN_DESK_XP_PER_ITEM,
} from '../data/cleanDesk';
import { INITIAL_STATE, sanitizePlayerName } from './storage';

export type GameAction =
  | { type: 'SET_ROLE'; role: Role }
  | { type: 'SET_PLAYER_NAME'; name: string }
  | { type: 'SET_SHARED_DEVICE_MODE'; enabled: boolean }
  | {
      type: 'COMPLETE_MISSION';
      missionId: string;
      earnedXp: number;
      maxXp: number;
      attentionTopicIds: string[];
    }
  | { type: 'FIND_CLEAN_DESK_ITEM'; itemId: string; mistakesMade: number }
  | { type: 'REMOVE_ATTENTION_TOPIC'; topicId: string }
  | { type: 'HYDRATE_FROM_STORAGE'; state: GameState }
  | { type: 'RESET_ALL' };

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, activeRole: action.role };

    case 'SET_PLAYER_NAME':
      return { ...state, playerName: sanitizePlayerName(action.name) };

    case 'SET_SHARED_DEVICE_MODE':
      return { ...state, sharedDeviceMode: action.enabled };

    case 'COMPLETE_MISSION': {
      const prev = state.missionProgress[action.missionId];
      const clampedEarned = Math.max(0, Math.min(action.earnedXp, action.maxXp));
      const bestXp = prev ? Math.max(prev.bestXp, clampedEarned) : clampedEarned;
      const perfect = Boolean(prev?.perfect) || clampedEarned === action.maxXp;

      const mergedAttention = Array.from(
        new Set([...state.attentionTopics, ...action.attentionTopicIds])
      );

      return {
        ...state,
        missionProgress: {
          ...state.missionProgress,
          [action.missionId]: {
            bestXp,
            maxXp: action.maxXp,
            perfect,
            completedAt: new Date().toISOString(),
          },
        },
        attentionTopics: mergedAttention,
      };
    }

    case 'FIND_CLEAN_DESK_ITEM': {
      const found = state.cleanDeskFoundIds.includes(action.itemId)
        ? state.cleanDeskFoundIds
        : [...state.cleanDeskFoundIds, action.itemId];

      const completedAll = found.length === CLEAN_DESK_ITEMS.length;
      const cleanDeskPerfect =
        state.cleanDeskPerfect || (completedAll && action.mistakesMade === 0);

      return {
        ...state,
        cleanDeskFoundIds: found,
        cleanDeskPerfect,
      };
    }

    case 'REMOVE_ATTENTION_TOPIC':
      return {
        ...state,
        attentionTopics: state.attentionTopics.filter((id) => id !== action.topicId),
      };

    case 'HYDRATE_FROM_STORAGE':
      return action.state;

    case 'RESET_ALL':
      return {
        ...INITIAL_STATE,
        activeRole: state.activeRole,
        sharedDeviceMode: state.sharedDeviceMode,
      };

    default:
      return state;
  }
}

export function getLevelForXp(xp: number): LevelInfo {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp) {
      current = lvl;
    }
  }
  return current;
}

/**
 * Pure deterministic projection of XP, level, badges, and demonstrated competencies.
 * Replaying missions never double-counts XP.
 */
export function deriveProgress(state: GameState, missions: Mission[]): DerivedProgress {
  let missionXp = 0;
  let maxMissionXp = 0;
  let completedMissionCount = 0;
  let hasPerfectMission = false;
  const completedByRole: Record<Role, number> = { cidadao: 0, servidor: 0 };
  const competenciesSet = new Set<string>();

  for (const mission of missions) {
    const missionMax = mission.scenes.length * 40;
    maxMissionXp += missionMax;
    const outcome = state.missionProgress[mission.id];
    if (outcome) {
      missionXp += Math.min(outcome.bestXp, missionMax);
      completedMissionCount += 1;
      completedByRole[mission.role] += 1;
      if (outcome.perfect) {
        hasPerfectMission = true;
      }
      for (const comp of mission.competencies) {
        competenciesSet.add(comp);
      }
    }
  }

  const cleanDeskXp =
    state.cleanDeskFoundIds.length * CLEAN_DESK_XP_PER_ITEM +
    (state.cleanDeskPerfect ? CLEAN_DESK_PERFECT_BONUS : 0);

  if (state.cleanDeskFoundIds.length === CLEAN_DESK_ITEMS.length) {
    competenciesSet.add('Política de Mesa Limpa e Tela Bloqueada');
  }

  const maxCleanDeskXp =
    CLEAN_DESK_ITEMS.length * CLEAN_DESK_XP_PER_ITEM + CLEAN_DESK_PERFECT_BONUS;

  const totalXp = missionXp + cleanDeskXp;
  const maxPossibleXp = maxMissionXp + maxCleanDeskXp;
  const level = getLevelForXp(totalXp);

  const progressPercentInLevel =
    level.nextMinXp === null
      ? 100
      : Math.min(
          100,
          Math.round(((totalXp - level.minXp) / (level.nextMinXp - level.minXp)) * 100)
        );

  const regionDone = (regionId: Mission['regionId']): boolean => {
    const regionMissions = missions.filter((m) => m.regionId === regionId);
    return (
      regionMissions.length > 0 &&
      regionMissions.every((m) => Boolean(state.missionProgress[m.id]))
    );
  };

  const unlockedBadgeIds: string[] = [];
  const unlockMap: Record<string, boolean> = {
    'primeiro-passo': completedMissionCount >= 1,
    'selo-marco-zero': regionDone('capital'),
    'forca-do-agreste': regionDone('agreste'),
    'escudo-do-sertao': regionDone('sertao'),
    'olho-de-lince': state.cleanDeskFoundIds.length === CLEAN_DESK_ITEMS.length,
    'nota-dez': hasPerfectMission,
    'visao-completa': completedByRole.cidadao >= 1 && completedByRole.servidor >= 1,
    'guardiao-de-pe': totalXp >= 600,
  };

  for (const badge of BADGES) {
    if (unlockMap[badge.id]) {
      unlockedBadgeIds.push(badge.id);
    }
  }

  return {
    totalXp,
    maxPossibleXp,
    level,
    progressPercentInLevel,
    unlockedBadgeIds,
    completedMissionCount,
    totalMissionCount: missions.length,
    completedByRole,
    demonstratedCompetencies: Array.from(competenciesSet),
  };
}
