import { BadgeDefinition, LevelInfo } from '../types/game';

export const LEVELS: LevelInfo[] = [
  { level: 1, title: 'Visitante do Marco Zero', minXp: 0, nextMinXp: 160 },
  { level: 2, title: 'Caminhante Consciente', minXp: 160, nextMinXp: 360 },
  { level: 3, title: 'Guardião do Agreste', minXp: 360, nextMinXp: 600 },
  { level: 4, title: 'Protetor da Transparência', minXp: 600, nextMinXp: 850 },
  { level: 5, title: 'Mestre Pernambuco Protege', minXp: 850, nextMinXp: null },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'primeiro-passo',
    title: 'Primeiro Passo',
    description: 'Concluiu sua primeira missão educativa na plataforma.',
    icon: '🧭',
    regionColor: '#003b71',
  },
  {
    id: 'selo-marco-zero',
    title: 'Selo Marco Zero',
    description: 'Concluiu 2 ou mais missões da Capital e Região Metropolitana do Recife.',
    icon: '🌊',
    regionColor: '#003b71',
  },
  {
    id: 'forca-do-agreste',
    title: 'Força do Agreste',
    description: 'Concluiu 2 ou mais missões ambientadas no Agreste pernambucano.',
    icon: '🌵',
    regionColor: '#1b7a58',
  },
  {
    id: 'escudo-do-sertao',
    title: 'Escudo do Sertão',
    description: 'Concluiu 2 ou mais missões ambientadas no Sertão pernambucano.',
    icon: '☀️',
    regionColor: '#b85d19',
  },
  {
    id: 'olho-de-lince',
    title: 'Olho de Lince',
    description: 'Completou uma vistoria no Jogo Dinâmico da Mesa Limpa (4+ riscos descobertos).',
    icon: '🔍',
    regionColor: '#d99b00',
  },
  {
    id: 'nota-dez',
    title: 'Nota Dez em Proteção',
    description: 'Concluiu pelo menos uma missão com pontuação máxima (100%).',
    icon: '⭐',
    regionColor: '#d99b00',
  },
  {
    id: 'visao-completa',
    title: 'Visão 360° de PE',
    description: 'Jogou e concluiu missões tanto como Cidadão quanto como Servidor Público.',
    icon: '🤝',
    regionColor: '#c8432e',
  },
  {
    id: 'guardiao-de-pe',
    title: 'Guardião de Pernambuco',
    description: 'Alcançou 600 XP ou mais em LGPD, LAI e Segurança da Informação.',
    icon: '🛡️',
    regionColor: '#1b7a58',
  },
];
