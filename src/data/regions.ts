import { RegionInfo } from '../types/game';

export const REGIONS: RegionInfo[] = [
  {
    id: 'capital',
    name: 'Capital & RMR',
    subtitle: 'Recife Antigo, Boa Vista e Olinda',
    cities: 'Recife • Olinda • Jaboatão',
    description:
      'Do atendimento movimentado no Expresso Cidadão às decisões no Palácio do Campo das Princesas e Secretarias Estaduais.',
    accentColor: '#003b71',
  },
  {
    id: 'agreste',
    name: 'Agreste Pernambucano',
    subtitle: 'Saúde pública e cotidiano digital',
    cities: 'Caruaru • Garanhuns • Santa Cruz',
    description:
      'Cuidado com dados sensíveis na UPA do Agreste e proteção contra golpes no movimento da Feira de Caruaru.',
    accentColor: '#1b7a58',
  },
  {
    id: 'sertao',
    name: 'Sertão do São Francisco',
    subtitle: 'Educação, Ouvidoria e Transparência',
    cities: 'Petrolina • Serra Talhada • Arcoverde',
    description:
      'Proteção de crianças e adolescentes nas escolas da GRE e uso prático da LAI e da Ouvidoria para fiscalizar serviços públicos.',
    accentColor: '#b85d19',
  },
  {
    id: 'estadual',
    name: 'Laboratórios Estaduais',
    subtitle: 'Treinos práticos de todo o estado',
    cities: 'Todo Pernambuco',
    description:
      'Desafios práticos de triagem LAI × LGPD e detecção de golpes digitais para afiar o olhar no dia a dia.',
    accentColor: '#c8432e',
  },
];
