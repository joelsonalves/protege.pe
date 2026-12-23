import { Mission, RegionId, Role, Scene } from '../types/game';

interface LocaleSeed {
  city: string;
  regionId: RegionId;
  cidadaoPlace: string;
  servidorPlace: string;
  sceneThemeCidadao: Mission['sceneTheme'];
  sceneThemeServidor: Mission['sceneTheme'];
  ddd: string;
}

const PERNAMBUCO_LOCALES: LocaleSeed[] = [
  { city: 'Recife (Boa Vista)', regionId: 'capital', cidadaoPlace: 'Expresso Cidadão Boa Vista', servidorPlace: 'Secretaria Estadual na Boa Vista', sceneThemeCidadao: 'expresso', sceneThemeServidor: 'palacio', ddd: '81' },
  { city: 'Recife (Recife Antigo)', regionId: 'capital', cidadaoPlace: 'Marco Zero e Porto Digital', servidorPlace: 'Órgão Estadual no Recife Antigo', sceneThemeCidadao: 'expresso', sceneThemeServidor: 'palacio', ddd: '81' },
  { city: 'Olinda', regionId: 'capital', cidadaoPlace: 'Expresso Cidadão de Olinda', servidorPlace: 'Unidade Regional em Olinda', sceneThemeCidadao: 'expresso', sceneThemeServidor: 'palacio', ddd: '81' },
  { city: 'Jaboatão dos Guararapes', regionId: 'capital', cidadaoPlace: 'UPA de Jaboatão', servidorPlace: 'GRE Metro Sul — Jaboatão', sceneThemeCidadao: 'upa', sceneThemeServidor: 'escola', ddd: '81' },
  { city: 'Paulista', regionId: 'capital', cidadaoPlace: 'Terminal e Comércio de Paulista', servidorPlace: 'Posto Estadual de Paulista', sceneThemeCidadao: 'expresso', sceneThemeServidor: 'palacio', ddd: '81' },
  { city: 'Cabo de Santo Agostinho', regionId: 'capital', cidadaoPlace: 'UPA do Cabo de Santo Agostinho', servidorPlace: 'Atendimento Público no Cabo', sceneThemeCidadao: 'upa', sceneThemeServidor: 'upa', ddd: '81' },
  { city: 'Igarassu', regionId: 'capital', cidadaoPlace: 'Centro Histórico de Igarassu', servidorPlace: 'Escola Estadual em Igarassu', sceneThemeCidadao: 'expresso', sceneThemeServidor: 'escola', ddd: '81' },
  { city: 'Camaragibe', regionId: 'capital', cidadaoPlace: 'Estação e Comércio de Camaragibe', servidorPlace: 'Unidade de Saúde em Camaragibe', sceneThemeCidadao: 'expresso', sceneThemeServidor: 'upa', ddd: '81' },
  { city: 'São Lourenço da Mata', regionId: 'capital', cidadaoPlace: 'Arena e Praça de São Lourenço', servidorPlace: 'Setor Administrativo em São Lourenço', sceneThemeCidadao: 'expresso', sceneThemeServidor: 'palacio', ddd: '81' },
  { city: 'Ipojuca (Porto de Galinhas)', regionId: 'capital', cidadaoPlace: 'Vila de Porto de Galinhas', servidorPlace: 'Posto de Atendimento em Ipojuca', sceneThemeCidadao: 'expresso', sceneThemeServidor: 'palacio', ddd: '81' },
  { city: 'Goiana', regionId: 'capital', cidadaoPlace: 'Feira e Centro de Goiana', servidorPlace: 'Hospital Regional em Goiana', sceneThemeCidadao: 'feira', sceneThemeServidor: 'upa', ddd: '81' },
  { city: 'Vitória de Santo Antão', regionId: 'capital', cidadaoPlace: 'Expresso Cidadão de Vitória', servidorPlace: 'GRE Mata Centro — Vitória', sceneThemeCidadao: 'expresso', sceneThemeServidor: 'escola', ddd: '81' },
  { city: 'Caruaru', regionId: 'agreste', cidadaoPlace: 'Feira de Caruaru', servidorPlace: 'Hospital Regional do Agreste', sceneThemeCidadao: 'feira', sceneThemeServidor: 'upa', ddd: '81' },
  { city: 'Garanhuns', regionId: 'agreste', cidadaoPlace: 'Expresso Cidadão de Garanhuns', servidorPlace: 'GRE Agreste Meridional — Garanhuns', sceneThemeCidadao: 'feira', sceneThemeServidor: 'escola', ddd: '87' },
  { city: 'Santa Cruz do Capibaribe', regionId: 'agreste', cidadaoPlace: 'Polo de Confecções de Santa Cruz', servidorPlace: 'Posto Fazendário em Santa Cruz', sceneThemeCidadao: 'feira', sceneThemeServidor: 'palacio', ddd: '81' },
  { city: 'Gravatá', regionId: 'agreste', cidadaoPlace: 'Centro e Comércio de Gravatá', servidorPlace: 'Unidade Estadual em Gravatá', sceneThemeCidadao: 'feira', sceneThemeServidor: 'upa', ddd: '81' },
  { city: 'Belo Jardim', regionId: 'agreste', cidadaoPlace: 'UPA de Belo Jardim', servidorPlace: 'Escola Estadual em Belo Jardim', sceneThemeCidadao: 'upa', sceneThemeServidor: 'escola', ddd: '81' },
  { city: 'Pesqueira', regionId: 'agreste', cidadaoPlace: 'Praça da Rosa em Pesqueira', servidorPlace: 'Núcleo Regional em Pesqueira', sceneThemeCidadao: 'feira', sceneThemeServidor: 'palacio', ddd: '87' },
  { city: 'Bezerros', regionId: 'agreste', cidadaoPlace: 'Centro Cultural de Bezerros', servidorPlace: 'Unidade de Atendimento em Bezerros', sceneThemeCidadao: 'feira', sceneThemeServidor: 'palacio', ddd: '81' },
  { city: 'Limoeiro', regionId: 'agreste', cidadaoPlace: 'Hospital Regional de Limoeiro', servidorPlace: 'GRE Vale do Capibaribe — Limoeiro', sceneThemeCidadao: 'upa', sceneThemeServidor: 'escola', ddd: '81' },
  { city: 'Surubim', regionId: 'agreste', cidadaoPlace: 'Feira Livre de Surubim', servidorPlace: 'Posto de Serviços em Surubim', sceneThemeCidadao: 'feira', sceneThemeServidor: 'palacio', ddd: '81' },
  { city: 'Petrolina', regionId: 'sertao', cidadaoPlace: 'Orla de Petrolina', servidorPlace: 'Expresso Cidadão de Petrolina', sceneThemeCidadao: 'ouvidoria', sceneThemeServidor: 'escola', ddd: '87' },
  { city: 'Serra Talhada', regionId: 'sertao', cidadaoPlace: 'Centro de Serra Talhada', servidorPlace: 'Hospital Regional em Serra Talhada', sceneThemeCidadao: 'ouvidoria', sceneThemeServidor: 'upa', ddd: '87' },
  { city: 'Arcoverde', regionId: 'sertao', cidadaoPlace: 'Portal do Sertão — Arcoverde', servidorPlace: 'GRE Sertão do Moxotó — Arcoverde', sceneThemeCidadao: 'ouvidoria', sceneThemeServidor: 'escola', ddd: '87' },
  { city: 'Salgueiro', regionId: 'sertao', cidadaoPlace: 'Estação e Comércio de Salgueiro', servidorPlace: 'Unidade Estadual em Salgueiro', sceneThemeCidadao: 'ouvidoria', sceneThemeServidor: 'palacio', ddd: '87' },
  { city: 'Araripina', regionId: 'sertao', cidadaoPlace: 'Polo Gesseiro de Araripina', servidorPlace: 'GRE Sertão do Araripe — Araripina', sceneThemeCidadao: 'escola', sceneThemeServidor: 'escola', ddd: '87' },
  { city: 'Afogados da Ingazeira', regionId: 'sertao', cidadaoPlace: 'Praça de Afogados da Ingazeira', servidorPlace: 'Ouvidoria Regional do Pajeú', sceneThemeCidadao: 'ouvidoria', sceneThemeServidor: 'ouvidoria', ddd: '87' },
  { city: 'Ouricuri', regionId: 'sertao', cidadaoPlace: 'Hospital Regional de Ouricuri', servidorPlace: 'Núcleo de Saúde em Ouricuri', sceneThemeCidadao: 'upa', sceneThemeServidor: 'upa', ddd: '87' },
  { city: 'Palmares', regionId: 'estadual', cidadaoPlace: 'Laboratório Cidadão — Mata Sul', servidorPlace: 'GRE Mata Sul — Palmares', sceneThemeCidadao: 'golpe-lab', sceneThemeServidor: 'lai-lab', ddd: '81' },
  { city: 'Fernando de Noronha', regionId: 'estadual', cidadaoPlace: 'Vila dos Remédios — Noronha', servidorPlace: 'Administração Distrital de Noronha', sceneThemeCidadao: 'golpe-lab', sceneThemeServidor: 'lai-lab', ddd: '81' },
];

type SceneBuilder = (loc: LocaleSeed, idx: number) => Scene;

interface ThemePack {
  titlePrefix: string;
  subtitle: string;
  competencies: string[];
  builders: [SceneBuilder, SceneBuilder, SceneBuilder];
}

// ============================================================================
// BANCO DE CENAS DO CIDADÃO (Linguagem Simples + Base Legal Real)
// ============================================================================

const CIDADAO_SCENES: SceneBuilder[] = [
  (loc, idx) => ({
    id: `cid-sc-${idx}-a`,
    format: 'dialogue',
    locationLabel: `${loc.city} • ${loc.cidadaoPlace}`,
    speaker: 'Atendente do Balcão',
    speakerRole: 'Cadastro Presencial',
    narrative: `Em ${loc.city}, ao pedir um serviço simples em ${loc.cidadaoPlace}, pedem seu CPF, foto do rosto, profissão e renda mensal "só para deixar no sistema". O que você faz?`,
    choices: [
      {
        id: 'a',
        label: 'Pergunto por que cada dado é necessário e só informo o que realmente precisa para o atendimento.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Acertou! Pela LGPD, nenhum lugar deve pedir mais dados do que o necessário para fazer o serviço.',
        legalBasis: 'LGPD (Lei nº 13.709/2018), Art. 6º, III — Princípio da Necessidade.',
        glossaryTopicId: 'lgpd-minimizacao',
      },
      {
        id: 'b',
        label: 'Passo o CPF e o telefone, mas não informo a renda mensal.',
        quality: 'partial',
        xp: 20,
        consequence: 'Você já evitou passar a renda, mas ainda vale perguntar para que o CPF e o telefone serão usados.',
        legalBasis: 'LGPD, Art. 6º, I e III — Finalidade e Necessidade.',
        glossaryTopicId: 'lgpd-minimizacao',
      },
      {
        id: 'c',
        label: 'Entrego todos os dados logo para terminar rápido.',
        quality: 'risky',
        xp: 5,
        consequence: 'Cuidado! Quanto mais dados seus ficam espalhados sem motivo, maior a chance de golpes ou vazamentos.',
        legalBasis: 'LGPD, Art. 6º, III — Coleta mínima de dados pessoais.',
        glossaryTopicId: 'lgpd-minimizacao',
      },
    ],
  }),
  (loc, idx) => ({
    id: `cid-sc-${idx}-b`,
    format: 'message',
    locationLabel: `${loc.city} • Mensagem no WhatsApp`,
    narrative: `Você está em ${loc.city} e recebe esta mensagem no WhatsApp prometendo agilizar um documento oficial. O que fazer?`,
    message: {
      channel: 'whatsapp',
      senderName: `Atendimento Rápido PE`,
      senderAddress: `+55 ${loc.ddd} 99${String(100 + (idx % 899)).padStart(3, '0')}-${String(1000 + ((idx * 37) % 8999)).padStart(4, '0')}`,
      timestamp: '10:42',
      body: `AVISO FINAL em ${loc.city}! Seu cadastro será cancelado hoje às 17h. Clique no link e digite o código de 6 números do seu SMS para não perder sua vaga!`,
      linkPreview: `http://atendimento-pe-rapido.xyz/validar-${idx}`,
    },
    choices: [
      {
        id: 'a',
        label: 'Não clico, não envio o código do SMS, bloqueio o contato e confiro apenas no site oficial (.pe.gov.br).',
        quality: 'ideal',
        xp: 40,
        consequence: 'Mandou bem! Link fora do ".pe.gov.br", pressa exagerada e pedido de código de SMS são marca registrada de golpe.',
        legalBasis: 'Cartilha de Segurança CERT.br — Phishing e proteção de códigos de verificação (2FA).',
        glossaryTopicId: 'seg-phishing',
      },
      {
        id: 'b',
        label: 'Clico no link só para olhar o site, mas não preencho nada.',
        quality: 'partial',
        xp: 20,
        consequence: 'Não digitar o código evitou o pior, mas clicar em links estranhos já traz risco ao seu celular.',
        legalBasis: 'Boas Práticas de Segurança Digital — CERT.br.',
        glossaryTopicId: 'seg-phishing',
      },
      {
        id: 'c',
        label: 'Mando o código do SMS rapidinho para não perder a vaga.',
        quality: 'risky',
        xp: 5,
        consequence: 'Perigo! Esse código serve para o golpista roubar seu WhatsApp ou sua conta Gov.br.',
        legalBasis: 'Cartilha CERT.br — Códigos de verificação nunca devem ser compartilhados.',
        glossaryTopicId: 'seg-phishing',
      },
    ],
  }),
  (loc, idx) => ({
    id: `cid-sc-${idx}-c`,
    format: 'dialogue',
    locationLabel: `${loc.city} • Direito à Informação Pública`,
    speaker: 'Morador do Bairro',
    speakerRole: `Cidadão de ${loc.city}`,
    narrative: `Um morador de ${loc.city} quer saber quanto o Estado gastou na reforma de uma escola local, mas tem dúvida se precisa pagar taxa ou explicar o motivo para pedir pela LAI. O que você responde?`,
    choices: [
      {
        id: 'a',
        label: 'Explico que é gratuito, pode ser visto no Portal da Transparência ou pedido na Ouvidoria/LAI sem precisar justificar o motivo.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Perfeito! A Lei de Acesso à Informação garante pedidos gratuitos e proíbe exigir explicação do porquê você quer o dado público.',
        legalBasis: 'LAI (Lei nº 12.527/2011), Art. 10, § 3º e Art. 12; Lei PE nº 14.804/2012.',
        glossaryTopicId: 'lai-prazos',
      },
      {
        id: 'b',
        label: 'Digo que é grátis, mas precisa enviar uma carta assinada explicando o motivo do pedido.',
        quality: 'partial',
        xp: 20,
        consequence: 'É grátis sim, mas não precisa carta nem justificativa: dá para pedir pela internet na Ouvidoria/e-SIC.',
        legalBasis: 'LAI, Art. 10, § 3º — Dispensa de justificativa.',
        glossaryTopicId: 'lai-prazos',
      },
      {
        id: 'c',
        label: 'Digo que valores de obras só podem ser vistos por vereadores ou deputados.',
        quality: 'risky',
        xp: 5,
        consequence: 'Nada disso! Qualquer cidadão tem direito de acompanhar como o dinheiro público é gasto.',
        legalBasis: 'LAI, Art. 3º, I e Art. 8º — Publicidade como regra.',
        glossaryTopicId: 'lai-transparencia',
      },
    ],
  }),
  (loc, idx) => ({
    id: `cid-sc-${idx}-d`,
    format: 'dialogue',
    locationLabel: `${loc.city} • Saúde e Exames`,
    speaker: 'Recepção de Saúde',
    speakerRole: 'Atendimento ao Paciente',
    narrative: `Ao buscar um resultado de exame em ${loc.city}, você vê uma pilha de exames de outras pessoas exposta em cima do balcão para quem quiser folhear. Como agir?`,
    choices: [
      {
        id: 'a',
        label: 'Aviso discretamente a equipe para guardar os exames, pois informações de saúde são dados sensíveis protegidos pela LGPD.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Atitude cidadã! Exames médicos são dados pessoais sensíveis e precisam ficar guardados com sigilo.',
        legalBasis: 'LGPD, Art. 5º, II e Art. 11 — Proteção reforçada a dados de saúde.',
        glossaryTopicId: 'lgpd-sensiveis',
      },
      {
        id: 'b',
        label: 'Pego apenas o meu exame e não falo nada.',
        quality: 'partial',
        xp: 20,
        consequence: 'Você respeitou a privacidade dos outros, mas um aviso educado ajuda a unidade a corrigir a falha na hora.',
        legalBasis: 'LGPD, Art. 11 — Cuidado com dados sensíveis.',
        glossaryTopicId: 'lgpd-sensiveis',
      },
      {
        id: 'c',
        label: 'Tiro foto dos exames dos outros e posto na internet para denunciar.',
        quality: 'risky',
        xp: 5,
        consequence: 'Cuidado! Postar fotos dos exames expõe ainda mais os pacientes. Denuncie à Ouvidoria sem divulgar dados de terceiros.',
        legalBasis: 'LGPD, Art. 11 — Não amplificar vazamentos de dados sensíveis.',
        glossaryTopicId: 'lgpd-sensiveis',
      },
    ],
  }),
  (loc, idx) => ({
    id: `cid-sc-${idx}-e`,
    format: 'message',
    locationLabel: `${loc.city} • E-mail na Caixa de Entrada`,
    narrative: `Você recebe este e-mail falando de uma suposta multa ou pendência em ${loc.city}. Como identificar se é seguro?`,
    message: {
      channel: 'email',
      senderName: 'Aviso Oficial Pernambuco',
      senderAddress: `cobranca@pe-regulariza-ja.net`,
      timestamp: '09:18',
      subject: `URGENTE: Regularize seu CPF em ${loc.city} hoje com 80% de desconto no PIX`,
      body: 'Evite bloqueio imediato do seu CPF pagando a taxa única no link abaixo em até 30 minutos.',
      linkPreview: `https://pe-regulariza-ja.net/pix-urgente-${idx}`,
    },
    choices: [
      {
        id: 'a',
        label: 'É golpe! Domínio ".net" não é oficial, governo não ameaça bloquear CPF em 30 minutos nem dá "80% de desconto no PIX".',
        quality: 'ideal',
        xp: 40,
        consequence: 'Olho vivo! Desconfie sempre de endereços fora de ".gov.br" / ".pe.gov.br" e de ofertas urgentes via PIX.',
        legalBasis: 'Cartilha CERT.br — Como reconhecer e-mails de phishing.',
        glossaryTopicId: 'seg-phishing',
      },
      {
        id: 'b',
        label: 'Respondo o e-mail perguntando qual é o órgão e informando meu telefone.',
        quality: 'partial',
        xp: 20,
        consequence: 'Responder ao golpista confirma que seu e-mail existe e ainda entrega seu telefone. Apenas apague e marque como spam.',
        legalBasis: 'Cartilha CERT.br — Engenharia Social.',
        glossaryTopicId: 'seg-phishing',
      },
      {
        id: 'c',
        label: 'Faço o PIX logo para não ter problema no CPF.',
        quality: 'risky',
        xp: 5,
        consequence: 'Armadilha! Esse tipo de cobrança urgente por e-mail vai direto para a conta de golpistas.',
        legalBasis: 'Cartilha CERT.br — Golpes Financeiros Online.',
        glossaryTopicId: 'seg-phishing',
      },
    ],
  }),
  (loc, idx) => ({
    id: `cid-sc-${idx}-f`,
    format: 'dialogue',
    locationLabel: `${loc.city} • Wi-Fi Aberto e QR Code`,
    speaker: 'Aviso na Praça',
    speakerRole: `Espaço Público em ${loc.city}`,
    narrative: `Numa praça movimentada de ${loc.city}, há um Wi-Fi aberto sem senha e um adesivo de QR Code colado por cima de um cartaz prometendo "brinde ao fazer login no banco". O que você faz?`,
    choices: [
      {
        id: 'a',
        label: 'Evito o QR Code adulterado e não acesso banco ou Gov.br em Wi-Fi aberto, usando meu 4G/5G.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Perfeito! Redes Wi-Fi abertas podem ser falsas e adesivos de QR Code colados por cima costumam levar a páginas de golpe.',
        legalBasis: 'Cartilha de Segurança CERT.br — Uso seguro de Wi-Fi público e QR Codes.',
        glossaryTopicId: 'seg-wifi-qr',
      },
      {
        id: 'b',
        label: 'Uso o Wi-Fi aberto apenas para olhar o app do banco rapidinho.',
        quality: 'risky',
        xp: 5,
        consequence: 'Risco alto! Nunca digite senhas bancárias ou do Gov.br em redes Wi-Fi desconhecidas.',
        legalBasis: 'Cartilha CERT.br — Redes sem fio públicas.',
        glossaryTopicId: 'seg-wifi-qr',
      },
      {
        id: 'c',
        label: 'Leio o QR Code só para conferir o link e fecho se achar estranho.',
        quality: 'partial',
        xp: 20,
        consequence: 'Conferir a URL ajuda, mas quando o adesivo já parece colado por cima prometendo brinde bancário, melhor nem apontar a câmera.',
        legalBasis: 'Boas Práticas de Segurança — Prevenção ao golpe do QR Code.',
        glossaryTopicId: 'seg-wifi-qr',
      },
    ],
  }),
  (loc, idx) => ({
    id: `cid-sc-${idx}-g`,
    format: 'dialogue',
    locationLabel: `${loc.city} • Proteção de Crianças`,
    speaker: 'Direção Escolar',
    speakerRole: `Comunidade Escolar de ${loc.city}`,
    narrative: `Uma escola ou projeto social em ${loc.city} quer publicar fotos de crianças de 9 anos em redes sociais abertas. O que a LGPD determina?`,
    choices: [
      {
        id: 'a',
        label: 'É obrigatório ter autorização específica de pelo menos um dos pais ou responsável legal, sem prejudicar a criança se não autorizarem.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Exato! O Art. 14 da LGPD protege crianças e adolescentes, colocando sempre o melhor interesse deles em primeiro lugar.',
        legalBasis: 'LGPD, Art. 14, § 1º — Dados pessoais de crianças e adolescentes.',
        glossaryTopicId: 'lgpd-criancas',
      },
      {
        id: 'b',
        label: 'Não precisa de autorização se a criança estiver sorrindo na foto.',
        quality: 'risky',
        xp: 5,
        consequence: 'Precisa sim! Crianças menores de 12 anos dependem do consentimento expresso dos pais ou responsáveis.',
        legalBasis: 'LGPD, Art. 14, § 1º.',
        glossaryTopicId: 'lgpd-criancas',
      },
      {
        id: 'c',
        label: 'Pode postar sem autorização desde que não coloque o sobrenome da criança.',
        quality: 'partial',
        xp: 20,
        consequence: 'O rosto na foto já identifica a criança, então a autorização dos responsáveis continua obrigatória.',
        legalBasis: 'LGPD, Art. 5º, I e Art. 14.',
        glossaryTopicId: 'lgpd-criancas',
      },
    ],
  }),
  (loc, idx) => ({
    id: `cid-sc-${idx}-h`,
    format: 'document',
    locationLabel: `${loc.city} • Ouvidoria e Sigilo`,
    narrative: `Um cidadão em ${loc.city} precisa registrar uma denúncia na Ouvidoria de Pernambuco, mas teme que o setor denunciado descubra quem ele é. Veja o resumo do canal:`,
    document: {
      header: 'OUVIDORIA GERAL DO ESTADO DE PERNAMBUCO',
      protocol: `OUV-PE-2026-${String(2000 + idx)}`,
      requester: `Cidadão de ${loc.city}`,
      subject: 'Relato de irregularidade em atendimento público',
      excerpt:
        'A Ouvidoria recebe relatos identificados (para você acompanhar a resposta) e garante proteção dos dados pessoais do denunciante.',
    },
    choices: [
      {
        id: 'a',
        label: 'Posso registrar na Ouvidoria com tranquilidade: a lei obriga manter a identidade do denunciante em sigilo perante o setor apurado.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Isso mesmo! Quem denuncia de boa-fé tem direito legal à preservação de sua identidade.',
        legalBasis: 'Lei nº 13.460/2017 e LAI, Art. 31 — Proteção ao denunciante.',
        glossaryTopicId: 'ouvidoria-sigilo',
      },
      {
        id: 'b',
        label: 'A Ouvidoria sempre entrega o nome do denunciante para a chefia do local denunciado.',
        quality: 'risky',
        xp: 5,
        consequence: 'Incorreto! Isso é proibido por lei — a identidade deve ser preservada para evitar retaliações.',
        legalBasis: 'Lei nº 13.460/2017 — Sigilo de identidade na Ouvidoria.',
        glossaryTopicId: 'ouvidoria-sigilo',
      },
      {
        id: 'c',
        label: 'Só existe sigilo se eu contratar um advogado para abrir o protocolo.',
        quality: 'partial',
        xp: 20,
        consequence: 'Não precisa de advogado! Qualquer cidadão pode registrar gratuitamente pela internet ou telefone.',
        legalBasis: 'Lei nº 13.460/2017 e Lei PE nº 14.804/2012.',
        glossaryTopicId: 'ouvidoria-sigilo',
      },
    ],
  }),
  (loc, idx) => ({
    id: `cid-sc-${idx}-i`,
    format: 'dialogue',
    locationLabel: `${loc.city} • Seus Direitos na LGPD`,
    speaker: 'Serviço Digital',
    speakerRole: 'Cadastro Online',
    narrative: `Você percebe que um cadastro antigo em ${loc.city} tem seu nome errado e continua mandando promoções que você não quer mais. O que você pode exigir pela LGPD?`,
    choices: [
      {
        id: 'a',
        label: 'Posso pedir correção dos dados, cancelar o consentimento das propagandas e saber com quem meus dados foram compartilhados.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Show! Esses são direitos garantidos a todo titular de dados pelo Art. 18 da LGPD.',
        legalBasis: 'LGPD, Art. 18 — Direitos do Titular de Dados Pessoais.',
        glossaryTopicId: 'lgpd-titular',
      },
      {
        id: 'b',
        label: 'Não posso fazer nada depois que fiz o cadastro.',
        quality: 'risky',
        xp: 5,
        consequence: 'Pode sim! Os dados são seus e a LGPD garante o controle sobre eles.',
        legalBasis: 'LGPD, Art. 18.',
        glossaryTopicId: 'lgpd-titular',
      },
      {
        id: 'c',
        label: 'Posso apenas trocar de e-mail para parar de receber mensagens.',
        quality: 'partial',
        xp: 20,
        consequence: 'Você não precisa trocar de e-mail: tem o direito legal de revogar o consentimento e pedir exclusão.',
        legalBasis: 'LGPD, Art. 18, VI e IX.',
        glossaryTopicId: 'lgpd-titular',
      },
    ],
  }),
];

// ============================================================================
// BANCO DE CENAS DO SERVIDOR PÚBLICO DE PE (Linguagem Simples + Base Legal Real)
// ============================================================================

const SERVIDOR_SCENES: SceneBuilder[] = [
  (loc, idx) => ({
    id: `srv-sc-${idx}-a`,
    format: 'document',
    locationLabel: `${loc.city} • ${loc.servidorPlace}`,
    narrative: `Você recebeu no SEI-PE um pedido de LAI sobre um documento público da unidade em ${loc.city}. O texto traz valores públicos e também o CPF e endereço residencial de um cidadão. Como responder?`,
    document: {
      header: `PEDIDO DE LAI — ${loc.servidorPlace.toUpperCase()}`,
      protocol: `PE-LAI-2026-${String(3000 + idx)}`,
      requester: `Solicitante via Ouvidoria/e-SIC`,
      subject: `Cópia de termo administrativo em ${loc.city}`,
      excerpt: `Objeto: Manutenção de equipamentos públicos em ${loc.city}\nValor público: R$ 48.500,00\nDado pessoal no anexo: CPF 321.654.987-00 • Endereço residencial pessoal`,
    },
    choices: [
      {
        id: 'a',
        label: 'Entrego o documento com tarjamento (acesso parcial) sobre o CPF e o endereço residencial, mantendo visíveis os dados públicos.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Excelente! Tarjamento (Art. 7º, § 2º da LAI) permite cumprir a transparência sem expor dados pessoais.',
        legalBasis: 'LAI, Art. 7º, § 2º (acesso parcial por tarjamento) e Art. 31; LGPD, Art. 23.',
        glossaryTopicId: 'lai-tarjamento',
      },
      {
        id: 'b',
        label: 'Nego o documento inteiro dizendo que a LGPD proíbe mostrar qualquer papel com CPF.',
        quality: 'risky',
        xp: 5,
        consequence: 'Atenção! A LGPD não serve para esconder gastos públicos. O correto é tarjar apenas o dado pessoal e liberar o resto.',
        legalBasis: 'LAI, Art. 7º, § 2º — Ocultação da parte sob sigilo.',
        glossaryTopicId: 'lai-tarjamento',
      },
      {
        id: 'c',
        label: 'Envio tudo sem tarjar nada porque o processo é público.',
        quality: 'partial',
        xp: 20,
        consequence: 'Os valores e o objeto são públicos, mas CPF e endereço residencial de pessoa física devem ser protegidos.',
        legalBasis: 'LAI, Art. 31 e LGPD, Art. 6º, III.',
        glossaryTopicId: 'lai-tarjamento',
      },
    ],
  }),
  (loc, idx) => ({
    id: `srv-sc-${idx}-b`,
    format: 'message',
    locationLabel: `${loc.city} • E-mail Funcional do Órgão`,
    narrative: `No fim do expediente em ${loc.city}, chega este e-mail na sua caixa institucional. Qual é a ação segura?`,
    message: {
      channel: 'email',
      senderName: 'TI Pernambuco Urgente',
      senderAddress: `alerta@suporte-sei-pe-gov.org`,
      timestamp: '16:48',
      subject: `[BLOQUEIO HOJE] Confirme sua matrícula e senha do SEI-PE — ${loc.city}`,
      body: 'Detectamos um erro na sua conta funcional. Clique abaixo e digite sua senha atual do SEI-PE para não perder o acesso amanhã.',
      linkPreview: `https://suporte-sei-pe-gov.org/validar-servidor-${idx}`,
    },
    choices: [
      {
        id: 'a',
        label: 'Não clico, não digito minha senha e aviso imediatamente a equipe de TI / Segurança do órgão sobre a tentativa de phishing.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Mandou bem! Domínio externo (.org), pressa no fim do expediente e pedido de senha são sinais claros de phishing.',
        legalBasis: 'LGPD, Art. 46 e Art. 48; Decreto PE nº 49.265/2020.',
        glossaryTopicId: 'seg-phishing',
      },
      {
        id: 'b',
        label: 'Só apago o e-mail e não aviso ninguém da equipe.',
        quality: 'partial',
        xp: 20,
        consequence: 'Você escapou do golpe, mas avisar a TI protege os outros colegas do órgão que receberam o mesmo e-mail.',
        legalBasis: 'Cultura de Prevenção a Incidentes — Decreto PE nº 49.265/2020.',
        glossaryTopicId: 'lgpd-incidente',
      },
      {
        id: 'c',
        label: 'Clico no link e digito minha senha para evitar bloqueio.',
        quality: 'risky',
        xp: 5,
        consequence: 'Alto risco! Entregar a senha do SEI-PE pode abrir processos sigilosos do Estado para invasores.',
        legalBasis: 'LGPD, Art. 46 — Medidas de segurança da informação.',
        glossaryTopicId: 'seg-phishing',
      },
    ],
  }),
  (loc, idx) => ({
    id: `srv-sc-${idx}-c`,
    format: 'dialogue',
    locationLabel: `${loc.city} • Gestão de Incidentes`,
    speaker: 'Colega do Setor',
    speakerRole: `Servidor em ${loc.city}`,
    narrative: `Um colega percebe que enviou por engano uma planilha com nome, CPF e telefone de cidadãos de ${loc.city} para um destinatário externo errado. O que fazer primeiro?`,
    choices: [
      {
        id: 'a',
        label: 'Avisar imediatamente a chefia, a TI e o Encarregado de Dados (DPO) do órgão para conter o problema e seguir o fluxo da SCGE-PE.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Conduta correta! Comunicar rápido reduz os danos aos cidadãos e cumpre a política estadual de proteção de dados.',
        legalBasis: 'LGPD, Art. 48; Decreto Estadual de PE nº 49.265/2020.',
        glossaryTopicId: 'lgpd-incidente',
      },
      {
        id: 'b',
        label: 'Ficar em silêncio e torcer para ninguém perceber.',
        quality: 'risky',
        xp: 5,
        consequence: 'Esconder um vazamento impede a proteção dos cidadãos afetados e agrava a responsabilidade do órgão.',
        legalBasis: 'LGPD, Art. 48 — Comunicação de incidentes de segurança.',
        glossaryTopicId: 'lgpd-incidente',
      },
      {
        id: 'c',
        label: 'Apenas pedir por e-mail para o destinatário apagar, sem avisar o DPO.',
        quality: 'partial',
        xp: 20,
        consequence: 'Pedir para apagar ajuda, mas o Encarregado de Dados (DPO) precisa registrar e avaliar o risco do incidente.',
        legalBasis: 'LGPD, Art. 41 e Art. 48.',
        glossaryTopicId: 'lgpd-incidente',
      },
    ],
  }),
  (loc, idx) => ({
    id: `srv-sc-${idx}-d`,
    format: 'dialogue',
    locationLabel: `${loc.city} • Prazos da LAI`,
    speaker: 'Coordenação Local',
    speakerRole: `${loc.servidorPlace}`,
    narrative: `Um pedido de acesso à informação sobre serviços em ${loc.city} está perto de completar 20 dias, mas o levantamento técnico ainda precisa de mais alguns dias. Qual é a regra da LAI?`,
    choices: [
      {
        id: 'a',
        label: 'Prorrogar formalmente por mais 10 dias corridos antes do vencimento, avisando o solicitante com justificativa clara.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Correto! A LAI permite prorrogação de +10 dias desde que registrada com justificativa antes do fim dos 20 dias.',
        legalBasis: 'LAI, Art. 11, § 2º; Lei PE nº 14.804/2012.',
        glossaryTopicId: 'lai-prazos',
      },
      {
        id: 'b',
        label: 'Deixar o prazo vencer e responder quando der, sem avisar o cidadão.',
        quality: 'partial',
        xp: 20,
        consequence: 'Sem o aviso formal de prorrogação, o órgão descumpre o prazo legal da LAI.',
        legalBasis: 'LAI, Art. 11, §§ 1º e 2º.',
        glossaryTopicId: 'lai-prazos',
      },
      {
        id: 'c',
        label: 'Responder que o dado não existe só para fechar o chamado no prazo.',
        quality: 'risky',
        xp: 5,
        consequence: 'Nunca! Informar dado falso ou negar informação pública indevidamente é falta grave prevista na LAI.',
        legalBasis: 'LAI, Art. 32 — Condutas ilícitas de agentes públicos.',
        glossaryTopicId: 'lai-prazos',
      },
    ],
  }),
  (loc, idx) => ({
    id: `srv-sc-${idx}-e`,
    format: 'message',
    locationLabel: `${loc.city} • Grupo de WhatsApp do Setor`,
    narrative: `No grupo de WhatsApp informal da equipe em ${loc.city} (que ainda tem ex-estagiários), alguém envia foto de um prontuário de saúde com CPF. Como agir?`,
    message: {
      channel: 'whatsapp',
      senderName: `Equipe ${loc.city}`,
      senderAddress: 'Grupo informal (32 pessoas)',
      timestamp: '11:25',
      body: `Gente, segue foto do laudo médico e CPF do cidadão atendido hoje em ${loc.city}. Alguém confere no sistema pra mim?`,
    },
    choices: [
      {
        id: 'a',
        label: 'Peço para apagar a foto na hora, oriento usar apenas o sistema oficial e informo a chefia/DPO sobre a exposição de dado sensível.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Conduta exemplar! Dados de saúde são sensíveis e jamais devem circular em grupos informais com terceiros.',
        legalBasis: 'LGPD, Art. 5º, II, Art. 11 e Art. 46.',
        glossaryTopicId: 'lgpd-sensiveis',
      },
      {
        id: 'b',
        label: 'Apenas respondo a dúvida sem comentar sobre a foto no grupo.',
        quality: 'partial',
        xp: 20,
        consequence: 'A foto com CPF e laudo continua exposta no celular de dezenas de pessoas, inclusive quem já saiu do órgão.',
        legalBasis: 'LGPD, Art. 11 e Art. 46.',
        glossaryTopicId: 'lgpd-sensiveis',
      },
      {
        id: 'c',
        label: 'Encaminho a foto para outro grupo para resolver mais rápido.',
        quality: 'risky',
        xp: 5,
        consequence: 'Reencaminhar amplia o vazamento de dados sensíveis de saúde!',
        legalBasis: 'LGPD, Art. 11 e Art. 48.',
        glossaryTopicId: 'lgpd-incidente',
      },
    ],
  }),
  (loc, idx) => ({
    id: `srv-sc-${idx}-f`,
    format: 'dialogue',
    locationLabel: `${loc.city} • Mesa Limpa e Tela Limpa`,
    speaker: 'Rotina do Balcão',
    speakerRole: `${loc.servidorPlace}`,
    narrative: `Você precisa sair da mesa por 5 minutos em ${loc.city} para buscar um processo, e seu computador está logado no sistema estadual com cadastros abertos. O que fazer?`,
    choices: [
      {
        id: 'a',
        label: 'Bloqueio a tela na hora (Win + L) e viro ou guardo papéis com dados pessoais que estejam sobre a mesa.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Hábito de ouro! Bloquear a tela e guardar documentos evita olhares curiosos e acessos indevidos em segundos.',
        legalBasis: 'LGPD, Art. 46 — Política de Mesa Limpa e Tela Limpa.',
        glossaryTopicId: 'seg-mesa-limpa',
      },
      {
        id: 'b',
        label: 'Só minimizo a janela, porque vou voltar rapidinho.',
        quality: 'partial',
        xp: 20,
        consequence: 'Minimizar não protege: qualquer pessoa pode clicar na barra inferior e abrir o sistema usando seu login.',
        legalBasis: 'LGPD, Art. 46 — Controle de acesso físico e lógico.',
        glossaryTopicId: 'seg-mesa-limpa',
      },
      {
        id: 'c',
        label: 'Deixo tudo aberto e ainda deixo a senha num post-it caso alguém precise.',
        quality: 'risky',
        xp: 5,
        consequence: 'Perigo duplo! Senha pessoal nunca se compartilha e tela aberta expõe dados de cidadãos.',
        legalBasis: 'LGPD, Art. 46 — Medidas de segurança administrativas.',
        glossaryTopicId: 'seg-mesa-limpa',
      },
    ],
  }),
  (loc, idx) => ({
    id: `srv-sc-${idx}-g`,
    format: 'document',
    locationLabel: `${loc.city} • Pesquisa e Anonimização`,
    narrative: `Uma universidade pede dados estatísticos de atendimentos em ${loc.city} para um estudo de políticas públicas. Qual é a forma certa de atender?`,
    document: {
      header: 'SOLICITAÇÃO DE DADOS ESTATÍSTICOS — PESQUISA',
      protocol: `PE-PESQ-2026-${String(4000 + idx)}`,
      requester: 'Grupo de Pesquisa Universitária de PE',
      subject: `Totais de atendimentos por faixa etária em ${loc.city}`,
      excerpt: 'Nossa planilha interna tem Nome, CPF, Endereço, Idade e Tipo de Atendimento.',
    },
    choices: [
      {
        id: 'a',
        label: 'Envio apenas a tabela agregada e anonimizada (totais por faixa etária), removendo de forma irreversível nomes, CPFs e endereços.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Perfeito! A anonimização (Art. 12 da LGPD) permite apoiar pesquisas públicas com zero risco à privacidade dos cidadãos.',
        legalBasis: 'LGPD, Art. 5º, XI e Art. 12 (dados anonimizados para estudos e pesquisas).',
        glossaryTopicId: 'lai-tarjamento',
      },
      {
        id: 'b',
        label: 'Mando a planilha inteira com CPF e peço para a universidade não espalhar.',
        quality: 'risky',
        xp: 5,
        consequence: 'Violação da LGPD! A pesquisa não precisa de CPF nem nome — enviar dados desnecessários é proibido.',
        legalBasis: 'LGPD, Art. 6º, III e Art. 12.',
        glossaryTopicId: 'lgpd-minimizacao',
      },
      {
        id: 'c',
        label: 'Nego o pedido inteiro para não ter trabalho de agrupar os números.',
        quality: 'partial',
        xp: 20,
        consequence: 'A LAI e a LGPD incentivam compartilhar dados estatísticos anonimizados para o interesse público.',
        legalBasis: 'LAI, Art. 7º e LGPD, Art. 12.',
        glossaryTopicId: 'lai-tarjamento',
      },
    ],
  }),
  (loc, idx) => ({
    id: `srv-sc-${idx}-h`,
    format: 'document',
    locationLabel: `${loc.city} • Ouvidoria e Proteção ao Denunciante`,
    narrative: `Você recebeu uma denúncia identificada na Ouvidoria local em ${loc.city} e precisa enviar o relato para apuração. O que fazer com os dados de quem denunciou?`,
    document: {
      header: 'DENÚNCIA RECEBIDA — PONTO FOCAL DE OUVIDORIA',
      protocol: `OUV-SRV-2026-${String(5000 + idx)}`,
      requester: `Denunciante identificado • Tel (${loc.ddd}) 99888-1122`,
      subject: `Apuração de irregularidade administrativa em ${loc.city}`,
      excerpt: 'Relato detalha horário e local do ocorrido, com nome e telefone do cidadão no cabeçalho.',
    },
    choices: [
      {
        id: 'a',
        label: 'Retiro nome, telefone e qualquer pista sobre quem denunciou, encaminhando apenas os fatos para a equipe de apuração.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Impecável! Proteger a identidade do denunciante é dever legal para garantir controle social seguro.',
        legalBasis: 'Lei nº 13.460/2017 e LAI, Art. 31.',
        glossaryTopicId: 'ouvidoria-sigilo',
      },
      {
        id: 'b',
        label: 'Deixo o nome completo do denunciante para a área denunciada poder ligar para ele.',
        quality: 'risky',
        xp: 5,
        consequence: 'Grave erro! Revelar quem denunciou ao setor investigado viola a Lei nº 13.460/2017.',
        legalBasis: 'Lei nº 13.460/2017 — Preservação de identidade.',
        glossaryTopicId: 'ouvidoria-sigilo',
      },
      {
        id: 'c',
        label: 'Apago o telefone, mas mantenho o nome completo no texto.',
        quality: 'partial',
        xp: 20,
        consequence: 'O nome completo já identifica a pessoa. Todos os dados que possam revelar o denunciante devem ser ocultados.',
        legalBasis: 'Lei nº 13.460/2017 e LAI, Art. 31.',
        glossaryTopicId: 'ouvidoria-sigilo',
      },
    ],
  }),
  (loc, idx) => ({
    id: `srv-sc-${idx}-i`,
    format: 'dialogue',
    locationLabel: `${loc.city} • Dados de Estudantes`,
    speaker: 'Secretaria Escolar / GRE',
    speakerRole: `Educação em ${loc.city}`,
    narrative: `Uma unidade escolar em ${loc.city} vai divulgar uma lista de turmas no mural externo e postar fotos de crianças no perfil oficial. Qual é a regra da LGPD?`,
    choices: [
      {
        id: 'a',
        label: 'Não expor CPF, telefone ou laudos médicos no mural e só publicar fotos de crianças cujos pais/responsáveis deram autorização formal.',
        quality: 'ideal',
        xp: 40,
        consequence: 'Excelente! Protege tanto os dados sensíveis quanto o melhor interesse das crianças e adolescentes.',
        legalBasis: 'LGPD, Art. 11 e Art. 14.',
        glossaryTopicId: 'lgpd-criancas',
      },
      {
        id: 'b',
        label: 'Colocar telefone dos pais e alergias no mural externo para todo mundo ver.',
        quality: 'risky',
        xp: 5,
        consequence: 'Jamais! Alergias e laudos são dados sensíveis de saúde e telefones em mural aberto facilitam golpes.',
        legalBasis: 'LGPD, Art. 11 e Art. 14.',
        glossaryTopicId: 'lgpd-criancas',
      },
      {
        id: 'c',
        label: 'Tirar o CPF do mural, mas postar fotos das crianças sem conferir a autorização.',
        quality: 'partial',
        xp: 20,
        consequence: 'Tirar o CPF é bom, mas publicar fotos de menores de 12 anos exige consentimento prévio dos responsáveis.',
        legalBasis: 'LGPD, Art. 14, § 1º.',
        glossaryTopicId: 'lgpd-criancas',
      },
    ],
  }),
];

const CIDADAO_THEMES: ThemePack[] = [
  {
    titlePrefix: 'Atendimento Seguro em',
    subtitle: 'Coleta mínima de dados, golpes no WhatsApp e acesso à informação pública.',
    competencies: ['Coleta Mínima (LGPD)', 'Defesa contra Golpes', 'Acesso à Informação (LAI)'],
    builders: [CIDADAO_SCENES[0], CIDADAO_SCENES[1], CIDADAO_SCENES[2]],
  },
  {
    titlePrefix: 'Saúde e Dia a Dia em',
    subtitle: 'Proteção de exames médicos, e-mails falsos e uso seguro de Wi-Fi público.',
    competencies: ['Dados Sensíveis de Saúde', 'Detecção de Phishing', 'Wi-Fi Público e QR Code'],
    builders: [CIDADAO_SCENES[3], CIDADAO_SCENES[4], CIDADAO_SCENES[5]],
  },
  {
    titlePrefix: 'Família e Cidadania em',
    subtitle: 'Direitos de crianças na escola, denúncia segura na Ouvidoria e direitos do titular.',
    competencies: ['Proteção de Crianças (LGPD)', 'Sigilo na Ouvidoria', 'Direitos do Titular'],
    builders: [CIDADAO_SCENES[6], CIDADAO_SCENES[7], CIDADAO_SCENES[8]],
  },
  {
    titlePrefix: 'Olho Vivo Digital em',
    subtitle: 'Como escapar de golpes no celular, conferir links oficiais e exercer seus direitos.',
    competencies: ['Prevenção a Golpes', 'Wi-Fi e QR Code Seguros', 'Direitos do Titular (LGPD)'],
    builders: [CIDADAO_SCENES[1], CIDADAO_SCENES[5], CIDADAO_SCENES[8]],
  },
  {
    titlePrefix: 'Transparência Cidadã em',
    subtitle: 'Acompanhe gastos públicos pela LAI, proteja seu CPF e use a Ouvidoria com sigilo.',
    competencies: ['Transparência Pública (LAI)', 'Coleta Mínima', 'Ouvidoria Segura'],
    builders: [CIDADAO_SCENES[2], CIDADAO_SCENES[0], CIDADAO_SCENES[7]],
  },
  {
    titlePrefix: 'Rotina Protegida em',
    subtitle: 'Cuidados práticos na fila do posto de saúde, na escola e no e-mail do dia a dia.',
    competencies: ['Sigilo de Exames', 'Proteção Infantil', 'E-mails Suspeitos'],
    builders: [CIDADAO_SCENES[3], CIDADAO_SCENES[6], CIDADAO_SCENES[4]],
  },
  {
    titlePrefix: 'Jornada LGPD & LAI em',
    subtitle: 'Decisões rápidas para proteger seus dados pessoais e fiscalizar serviços públicos.',
    competencies: ['Direitos do Titular', 'Pedidos na LAI', 'Prevenção a Phishing'],
    builders: [CIDADAO_SCENES[8], CIDADAO_SCENES[2], CIDADAO_SCENES[4]],
  },
];

const SERVIDOR_THEMES: ThemePack[] = [
  {
    titlePrefix: 'Expediente Seguro em',
    subtitle: 'Tarjamento na LAI, e-mail de phishing institucional e resposta rápida a incidentes.',
    competencies: ['Tarjamento / Acesso Parcial', 'Defesa contra Phishing', 'Gestão de Incidentes'],
    builders: [SERVIDOR_SCENES[0], SERVIDOR_SCENES[1], SERVIDOR_SCENES[2]],
  },
  {
    titlePrefix: 'Transparência e Plantão em',
    subtitle: 'Prazos de 20+10 dias da LAI, sigilo de prontuário no WhatsApp e Mesa Limpa.',
    competencies: ['Prazos da LAI', 'Sigilo de Dados de Saúde', 'Política de Mesa Limpa'],
    builders: [SERVIDOR_SCENES[3], SERVIDOR_SCENES[4], SERVIDOR_SCENES[5]],
  },
  {
    titlePrefix: 'Governança de Dados em',
    subtitle: 'Anonimização para pesquisas, sigilo do denunciante e cuidado com dados escolares.',
    competencies: ['Anonimização (LGPD)', 'Sigilo na Ouvidoria', 'Dados de Crianças (Art. 14)'],
    builders: [SERVIDOR_SCENES[6], SERVIDOR_SCENES[7], SERVIDOR_SCENES[8]],
  },
  {
    titlePrefix: 'Atendimento e SEI-PE em',
    subtitle: 'Harmonia entre LAI e LGPD, bloqueio de tela e proteção de credenciais funcionais.',
    competencies: ['LAI × LGPD', 'Mesa Limpa e Tela Limpa', 'Segurança do SEI-PE'],
    builders: [SERVIDOR_SCENES[0], SERVIDOR_SCENES[5], SERVIDOR_SCENES[1]],
  },
  {
    titlePrefix: 'Integridade Pública em',
    subtitle: 'Encaminhamento seguro de denúncias, prazos legais e comunicação ao DPO/SCGE-PE.',
    competencies: ['Proteção ao Denunciante', 'Prazos da LAI', 'Comunicação ao DPO'],
    builders: [SERVIDOR_SCENES[7], SERVIDOR_SCENES[3], SERVIDOR_SCENES[2]],
  },
  {
    titlePrefix: 'Proteção de Sensíveis em',
    subtitle: 'Cuidado com prontuários, murais escolares e bases estatísticas anonimizadas.',
    competencies: ['Dados Sensíveis de Saúde', 'Dados de Estudantes', 'Anonimização Real'],
    builders: [SERVIDOR_SCENES[4], SERVIDOR_SCENES[8], SERVIDOR_SCENES[6]],
  },
  {
    titlePrefix: 'Missão DPO & Transparência em',
    subtitle: 'Triagem de pedidos, prevenção de vazamentos e resposta segura a cidadãos.',
    competencies: ['Acesso Parcial (LAI)', 'Gestão de Incidentes', 'Pesquisa Anonimizada'],
    builders: [SERVIDOR_SCENES[0], SERVIDOR_SCENES[2], SERVIDOR_SCENES[6]],
  },
];

function buildRoleMissions(role: Role, count: number): Mission[] {
  const themes = role === 'cidadao' ? CIDADAO_THEMES : SERVIDOR_THEMES;
  const generated: Mission[] = [];

  for (let i = 0; i < count; i++) {
    const loc = PERNAMBUCO_LOCALES[i % PERNAMBUCO_LOCALES.length];
    const themeIdx = Math.floor(i / PERNAMBUCO_LOCALES.length) % themes.length;
    const theme = themes[themeIdx];
    const episodeNumber = i + 5; // 1..4 are the flagship hand-crafted missions

    const id = `${role}-pe-${String(episodeNumber).padStart(3, '0')}`;
    const title = `${theme.titlePrefix} ${loc.city} #${episodeNumber}`;
    const locationName = role === 'cidadao' ? loc.cidadaoPlace : loc.servidorPlace;
    const sceneTheme = role === 'cidadao' ? loc.sceneThemeCidadao : loc.sceneThemeServidor;

    generated.push({
      id,
      title,
      subtitle: theme.subtitle,
      regionId: loc.regionId,
      role,
      locationName,
      sceneTheme,
      estimatedMinutes: 3,
      competencies: theme.competencies,
      scenes: [
        theme.builders[0](loc, episodeNumber * 10 + 1),
        theme.builders[1](loc, episodeNumber * 10 + 2),
        theme.builders[2](loc, episodeNumber * 10 + 3),
      ],
    });
  }

  return generated;
}

export const GENERATED_CIDADAO_MISSIONS: Mission[] = buildRoleMissions('cidadao', 196);
export const GENERATED_SERVIDOR_MISSIONS: Mission[] = buildRoleMissions('servidor', 196);
