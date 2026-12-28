export type Role = 'cidadao' | 'servidor';

export type RegionId = 'capital' | 'agreste' | 'sertao' | 'estadual';

export type SceneFormat = 'dialogue' | 'document' | 'message';

export type ChoiceQuality = 'ideal' | 'partial' | 'risky';

export type RouteView =
  | { name: 'map' }
  | { name: 'mission'; missionId: string }
  | { name: 'clean-desk' }
  | { name: 'badges' }
  | { name: 'glossary'; highlightTopicId?: string }
  | { name: 'privacy' };

export interface RegionInfo {
  id: RegionId;
  name: string;
  subtitle: string;
  cities: string;
  description: string;
  accentColor: string;
}

export interface Choice {
  id: string;
  label: string;
  quality: ChoiceQuality;
  xp: number;
  consequence: string;
  legalBasis: string;
  glossaryTopicId: string;
}

export interface DocumentPreview {
  header: string;
  protocol: string;
  requester: string;
  subject: string;
  excerpt: string;
  sensitiveHighlights?: string[];
}

export interface MessagePreview {
  channel: 'whatsapp' | 'email';
  senderName: string;
  senderAddress: string;
  timestamp: string;
  subject?: string;
  body: string;
  linkPreview?: string;
}

export interface Scene {
  id: string;
  format: SceneFormat;
  locationLabel: string;
  speaker?: string;
  speakerRole?: string;
  narrative: string;
  document?: DocumentPreview;
  message?: MessagePreview;
  choices: Choice[];
}

export interface Mission {
  id: string;
  title: string;
  subtitle: string;
  regionId: RegionId;
  role: Role;
  locationName: string;
  sceneTheme:
    | 'expresso'
    | 'palacio'
    | 'upa'
    | 'feira'
    | 'escola'
    | 'ouvidoria'
    | 'lai-lab'
    | 'golpe-lab'
    | 'olinda'
    | 'garanhuns'
    | 'noronha'
    | 'ipojuca'
    | 'serra-talhada'
    | 'jaboatao';
  estimatedMinutes: number;
  competencies: string[];
  scenes: Scene[];
}

export interface CleanDeskItem {
  id: string;
  title: string;
  shortLabel: string;
  riskDescription: string;
  fixAction: string;
  legalBasis: string;
  glossaryTopicId: string;
  /** Position in the 800x460 SVG viewport */
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface GlossaryEntry {
  id: string;
  term: string;
  category: 'LGPD' | 'LAI' | 'Segurança' | 'Pernambuco';
  shortDefinition: string;
  practicalTip: string;
  legalReference?: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  regionColor: string;
}

export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextMinXp: number | null;
}

export interface MissionOutcome {
  bestXp: number;
  maxXp: number;
  perfect: boolean;
  completedAt: string;
}

export interface GameState {
  schemaVersion: 1;
  playerName: string;
  activeRole: Role;
  sharedDeviceMode: boolean;
  missionProgress: Record<string, MissionOutcome>;
  cleanDeskFoundIds: string[];
  cleanDeskPerfect: boolean;
  attentionTopics: string[];
}

export interface DerivedProgress {
  totalXp: number;
  maxPossibleXp: number;
  level: LevelInfo;
  progressPercentInLevel: number;
  unlockedBadgeIds: string[];
  completedMissionCount: number;
  totalMissionCount: number;
  completedByRole: Record<Role, number>;
  demonstratedCompetencies: string[];
}
