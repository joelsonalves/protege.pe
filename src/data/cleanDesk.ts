import { CleanDeskItem } from '../types/game';

export const CLEAN_DESK_XP_PER_ITEM = 20;
export const CLEAN_DESK_PERFECT_BONUS = 20;
export const CLEAN_DESK_RISKS_PER_ROUND = 4;

export interface CleanDeskOffice {
  id: string;
  name: string;
  city: string;
}

export interface CleanDeskSafeItem {
  id: string;
  label: string;
  icon: string;
}

export interface DeskSlot {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const DESK_SLOTS: DeskSlot[] = [
  { x: 46, y: 62, width: 215, height: 122 },
  { x: 292, y: 54, width: 215, height: 122 },
  { x: 538, y: 62, width: 215, height: 122 },
  { x: 46, y: 266, width: 215, height: 126 },
  { x: 292, y: 274, width: 215, height: 126 },
  { x: 538, y: 266, width: 215, height: 126 },
];

export const CLEAN_DESK_OFFICES: CleanDeskOffice[] = [
  { id: 'expresso-recife', name: 'Balcão do Expresso Cidadão', city: 'Recife Antigo' },
  { id: 'upa-caruaru', name: 'Recepção da UPA 24h', city: 'Caruaru' },
  { id: 'gre-petrolina', name: 'Secretaria Escolar / GRE', city: 'Petrolina' },
  { id: 'secretaria-boavista', name: 'Setor de Contratos (SEI-PE)', city: 'Recife • Boa Vista' },
  { id: 'ouvidoria-olinda', name: 'Ponto Focal de Ouvidoria', city: 'Olinda' },
  { id: 'posto-garanhuns', name: 'Unidade Regional de Atendimento', city: 'Garanhuns' },
];

export const CLEAN_DESK_SAFE_ITEMS: CleanDeskSafeItem[] = [
  { id: 'safe-caneca', label: 'Caneca de café de PE', icon: '☕' },
  { id: 'safe-garrafa', label: 'Garrafa de água fechada', icon: '💧' },
  { id: 'safe-caderno', label: 'Caderno fechado sem dados', icon: '📓' },
  { id: 'safe-planta', label: 'Vasinho de cacto na mesa', icon: '🌵' },
];

export const CLEAN_DESK_ITEMS: CleanDeskItem[] = [
  {
    id: 'postit-senha',
    title: 'Post-it com senha colado no monitor',
    shortLabel: '🗒️ Post-it: Senha Pe@2026',
    riskDescription:
      'A senha do SEI-PE foi anotada num papel amarelo na borda do monitor, visível para qualquer pessoa no balcão.',
    fixAction:
      'Destrua o papel, troque a senha e ative verificação em duas etapas (2FA) em vez de anotar senhas à vista.',
    legalBasis: 'LGPD — Art. 46 (medidas de segurança técnicas e administrativas)',
    glossaryTopicId: 'seg-mesa-limpa',
    x: 0, y: 0, width: 215, height: 122,
  },
  {
    id: 'tela-desbloqueada',
    title: 'Tela desbloqueada com cadastro de cidadãos',
    shortLabel: '💻 Tela aberta com CPFs',
    riskDescription:
      'O computador ficou destravado exibindo CPF, telefone e endereço de dezenas de pessoas enquanto o atendente saiu.',
    fixAction:
      'Sempre bloqueie a tela ao levantar (Win + L no Windows) e ative o bloqueio automático por inatividade.',
    legalBasis: 'LGPD — Art. 46; Política de Mesa Limpa e Tela Limpa',
    glossaryTopicId: 'seg-mesa-limpa',
    x: 0, y: 0, width: 215, height: 122,
  },
  {
    id: 'dossie-cpf',
    title: 'Pasta aberta com RG, CPF e laudo médico',
    shortLabel: '📁 Pasta aberta com Laudo',
    riskDescription:
      'Cópias de documentos e um laudo médico (dado pessoal sensível) ficaram abertos em cima do balcão.',
    fixAction:
      'Guarde documentos físicos em gaveta trancada e deixe sobre a mesa apenas o processo do atendimento atual.',
    legalBasis: 'LGPD — Art. 5º, II, Art. 11 e Art. 46',
    glossaryTopicId: 'lgpd-sensiveis',
    x: 0, y: 0, width: 215, height: 122,
  },
  {
    id: 'pendrive-achado',
    title: 'Pen drive desconhecido plugado no PC',
    shortLabel: '🔌 Pen drive estranho no USB',
    riskDescription:
      'Um pen drive sem dono encontrado na sala de espera foi espetado no PC do órgão, podendo instalar vírus ou ransomware.',
    fixAction:
      'Nunca conecte USB desconhecido em equipamentos públicos. Entregue à equipe de TI para análise ou descarte.',
    legalBasis: 'LGPD — Art. 6º, VIII (Prevenção) e Art. 46 (Medidas de segurança); Boas Práticas CERT.br',
    glossaryTopicId: 'lgpd-incidente',
    x: 0, y: 0, width: 215, height: 122,
  },
  {
    id: 'impressora-folhas',
    title: 'Lista de CPFs esquecida na impressora',
    shortLabel: '🖨️ Folhas de CPF na bandeja',
    riskDescription:
      'Uma planilha impressa com nome completo, CPF e telefone ficou abandonada na impressora compartilhada.',
    fixAction:
      'Recolha impressões na hora (ou use PIN de impressão) e descarte rascunhos na fragmentadora.',
    legalBasis: 'LGPD — Art. 6º, VII (Segurança) e Art. 46',
    glossaryTopicId: 'seg-mesa-limpa',
    x: 0, y: 0, width: 215, height: 122,
  },
  {
    id: 'lixo-comum',
    title: 'Cópias de documentos jogadas no lixo comum',
    shortLabel: '🗑️ Cópia de RG no cesto',
    riskDescription:
      'Cópias inteiras de RG, CPF e comprovantes de residência foram jogadas sem rasgar no cesto de lixo comum.',
    fixAction:
      'Cópias descartáveis e rascunhos com dados pessoais devem ser triturados em fragmentadora antes do descarte (documentos oficiais seguem a tabela de temporalidade).',
    legalBasis: 'LGPD — Art. 16 e Art. 46 (Eliminação segura); Lei nº 8.159/1991 (Arquivos Públicos)',
    glossaryTopicId: 'seg-mesa-limpa',
    x: 0, y: 0, width: 215, height: 122,
  },
  {
    id: 'whatsapp-web-aberto',
    title: 'WhatsApp Web aberto enviando prontuários',
    shortLabel: '💬 WhatsApp Web com exames',
    riskDescription:
      'O navegador mostra um grupo informal de WhatsApp com fotos de exames de pacientes abertos na tela do balcão.',
    fixAction:
      'Não use WhatsApp pessoal para trafegar dados sensíveis de saúde; utilize apenas os sistemas oficiais do Estado.',
    legalBasis: 'LGPD — Art. 11 (Dados Sensíveis) e Art. 46',
    glossaryTopicId: 'lgpd-sensiveis',
    x: 0, y: 0, width: 215, height: 122,
  },
  {
    id: 'cracha-solto',
    title: 'Crachá de acesso restrito deixado solto',
    shortLabel: '🪪 Crachá de servidor solto',
    riskDescription:
      'O cartão de acesso a áreas restritas e arquivos físicos ficou abandonado perto da área de espera do público.',
    fixAction:
      'Mantenha crachás e chaves de arquivo sempre consigo; em caso de perda, comunique a segurança imediatamente.',
    legalBasis: 'LGPD — Art. 46 (Controle de acesso físico)',
    glossaryTopicId: 'seg-mesa-limpa',
    x: 0, y: 0, width: 215, height: 122,
  },
  {
    id: 'quadro-senha-wifi',
    title: 'Senha da rede interna escrita no quadro',
    shortLabel: '📋 Senha da rede no quadro',
    riskDescription:
      'A senha do Wi-Fi administrativo interno (que dá acesso aos sistemas) está escrita num quadro visível do corredor.',
    fixAction:
      'Rede interna administrativa nunca deve ser compartilhada em mural; visitantes devem usar apenas rede isolada.',
    legalBasis: 'Boas Práticas de Segurança de Redes — CERT.br',
    glossaryTopicId: 'seg-wifi-qr',
    x: 0, y: 0, width: 215, height: 122,
  },
  {
    id: 'email-phishing-aberto',
    title: 'E-mail falso do "Suporte SEI" aberto',
    shortLabel: '✉️ Link suspeito "sei-pe.xyz"',
    riskDescription:
      'Um e-mail com domínio falso pedindo recadastramento urgente de senha está aberto pronto para ser clicado.',
    fixAction:
      'Não clique em links fora de ".pe.gov.br" e reporte imediatamente a tentativa de phishing para a equipe de TI.',
    legalBasis: 'LGPD — Art. 46 e Prevenção a Phishing (CERT.br)',
    glossaryTopicId: 'seg-phishing',
    x: 0, y: 0, width: 215, height: 122,
  },
  {
    id: 'lista-alunos-mural',
    title: 'Lista de crianças com laudo no balcão',
    shortLabel: '🧒 Planilha de alunos e laudos',
    riskDescription:
      'Uma folha com nomes de estudantes, telefones dos pais e observações de saúde ficou virada para o público.',
    fixAction:
      'Dados de crianças e adolescentes exigem proteção redobrada (Art. 14 LGPD) e acesso restrito à equipe autorizada.',
    legalBasis: 'LGPD — Art. 11 e Art. 14 (Crianças e Adolescentes)',
    glossaryTopicId: 'lgpd-criancas',
    x: 0, y: 0, width: 215, height: 122,
  },
  {
    id: 'denuncia-identificada',
    title: 'Denúncia com nome do denunciante à vista',
    shortLabel: '📣 Ficha com nome do denunciante',
    riskDescription:
      'Uma ficha de denúncia da Ouvidoria ficou aberta mostrando o nome e telefone de quem fez o relato.',
    fixAction:
      'Preserve rigorosamente o sigilo da identidade do denunciante (Lei nº 13.460/2017) e guarde o registro em local protegido.',
    legalBasis: 'Lei nº 13.460/2017, Art. 10, § 7º e LAI — Art. 31',
    glossaryTopicId: 'ouvidoria-sigilo',
    x: 0, y: 0, width: 215, height: 122,
  },
];
