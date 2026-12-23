import { CleanDeskItem } from '../types/game';

export const CLEAN_DESK_XP_PER_ITEM = 25;
export const CLEAN_DESK_PERFECT_BONUS = 15;

export const CLEAN_DESK_ITEMS: CleanDeskItem[] = [
  {
    id: 'postit-senha',
    title: 'Post-it com senha colado no monitor',
    shortLabel: 'Post-it no monitor',
    riskDescription:
      'A senha do SEI-PE está escrita em um papel amarelo colado na borda do monitor, visível para qualquer pessoa que passe pelo balcão.',
    fixAction:
      'Remova o post-it imediatamente, destrua o papel e utilize um gerenciador de senhas ou senha pessoal memorizada + autenticação em dois fatores.',
    legalBasis: 'LGPD — Art. 46 (medidas de segurança técnicas e administrativas)',
    glossaryTopicId: 'seg-mesa-limpa',
    x: 410,
    y: 120,
    width: 68,
    height: 54,
  },
  {
    id: 'tela-desbloqueada',
    title: 'Tela desbloqueada com cadastro de cidadãos',
    shortLabel: 'Monitor desbloqueado',
    riskDescription:
      'O computador do atendimento ficou ligado e desbloqueado exibindo CPF, telefone e endereço de dezenas de cidadãos enquanto o atendente saiu para o café.',
    fixAction:
      'Bloqueie sempre a tela ao se ausentar (atalho Win + L) e ative o bloqueio automático por inatividade.',
    legalBasis: 'LGPD — Art. 46; Política de Mesa Limpa e Tela Limpa',
    glossaryTopicId: 'seg-mesa-limpa',
    x: 235,
    y: 78,
    width: 170,
    height: 118,
  },
  {
    id: 'dossie-cpf',
    title: 'Pasta aberta com cópias de RG, CPF e laudo médico',
    shortLabel: 'Documentos abertos na mesa',
    riskDescription:
      'Cópias de documentos e um laudo médico (dado pessoal sensível) ficaram abertos sobre o balcão de atendimento público.',
    fixAction:
      'Guarde documentos físicos em gaveta ou armário trancado e só mantenha sobre a mesa o processo do atendimento em andamento.',
    legalBasis: 'LGPD — Art. 5º, II, Art. 11 e Art. 46',
    glossaryTopicId: 'lgpd-sensiveis',
    x: 56,
    y: 268,
    width: 170,
    height: 112,
  },
  {
    id: 'pendrive-achado',
    title: 'Pen drive desconhecido plugado no computador',
    shortLabel: 'Pen drive desconhecido',
    riskDescription:
      'Um pen drive sem identificação encontrado na sala de espera foi conectado ao PC da repartição, podendo instalar malware ou ransomware na rede do Estado.',
    fixAction:
      'Nunca conecte dispositivos USB desconhecidos em equipamentos públicos. Encaminhe à equipe de TI para descarte ou análise segura.',
    legalBasis: 'Boas Práticas de Segurança da Informação e Prevenção a Incidentes (LGPD Art. 48)',
    glossaryTopicId: 'lgpd-incidente',
    x: 472,
    y: 292,
    width: 92,
    height: 56,
  },
  {
    id: 'impressora-folhas',
    title: 'Planilha com dados pessoais esquecida na impressora',
    shortLabel: 'Folhas na impressora',
    riskDescription:
      'Uma lista impressa de beneficiários com nome completo, CPF e telefone ficou abandonada na bandeja da impressora compartilhada.',
    fixAction:
      'Retire impressões imediatamente (ou use impressão por PIN) e descarte rascunhos com dados pessoais em fragmentadora, nunca no lixo comum.',
    legalBasis: 'LGPD — Art. 6º, VII (Segurança) e Art. 46',
    glossaryTopicId: 'seg-mesa-limpa',
    x: 604,
    y: 190,
    width: 146,
    height: 122,
  },
];
