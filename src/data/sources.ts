export interface OfficialSource {
  id: string;
  title: string;
  shortTag: string;
  organ: string;
  summary: string;
  url: string;
}

export const OFFICIAL_SOURCES: OfficialSource[] = [
  {
    id: 'lgpd-federal',
    title: 'Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018)',
    shortTag: 'LGPD',
    organ: 'Presidência da República / Planalto',
    summary:
      'Define as regras no Brasil para coletar, usar, guardar e proteger dados pessoais, garantindo direitos ao cidadão (titular) e deveres ao Poder Público.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
  },
  {
    id: 'decreto-pe-lgpd',
    title: 'Política Estadual de Proteção de Dados Pessoais (Decreto PE nº 49.265/2020)',
    shortTag: 'Pernambuco • LGPD',
    organ: 'Governo do Estado de Pernambuco / SCGE-PE',
    summary:
      'Regulamenta a aplicação da LGPD nos órgãos e entidades do Poder Executivo de Pernambuco, definindo governança, Encarregado de Dados (DPO) e atuação da SCGE-PE.',
    url: 'https://legis.alepe.pe.gov.br/texto.aspx?tiponorma=6&numero=49265&complemento=0&ano=2020',
  },
  {
    id: 'lai-federal',
    title: 'Lei de Acesso à Informação (Lei nº 12.527/2011)',
    shortTag: 'LAI',
    organ: 'Presidência da República / Planalto',
    summary:
      'Garante a qualquer pessoa o direito de pedir e receber informações públicas de forma gratuita, com prazo de 20 dias (+10 prorrogáveis) e acesso parcial por tarjamento.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm',
  },
  {
    id: 'lai-pe',
    title: 'Lei Estadual de Acesso à Informação de Pernambuco (Lei PE nº 14.804/2012)',
    shortTag: 'Pernambuco • LAI',
    organ: 'Assembleia Legislativa / Governo de Pernambuco',
    summary:
      'Estabelece os procedimentos de transparência ativa e passiva, Ouvidoria e acesso à informação no âmbito do Poder Executivo do Estado de Pernambuco.',
    url: 'https://legis.alepe.pe.gov.br/texto.aspx?tiponorma=1&numero=14804&complemento=0&ano=2012',
  },
  {
    id: 'lei-usuario-servicos',
    title: 'Código de Defesa do Usuário de Serviços Públicos (Lei nº 13.460/2017)',
    shortTag: 'Ouvidoria',
    organ: 'Presidência da República / Planalto',
    summary:
      'Estabelece direitos dos usuários de serviços públicos, atuação das Ouvidorias e preservação da identidade de quem faz denúncias (Art. 10, § 7º).',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm',
  },
  {
    id: 'eca-digital',
    title: 'ECA Digital — Proteção de Crianças e Adolescentes em Ambientes Digitais (Lei nº 15.211/2025)',
    shortTag: 'ECA Digital',
    organ: 'Presidência da República / Planalto',
    summary:
      'Em vigor desde março de 2026, exige verificação confiável de idade, privacidade por padrão, supervisão parental, proíbe loot boxes e perfilamento comercial de crianças e adolescentes, com fiscalização da ANPD.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm',
  },
  {
    id: 'anpd-poder-publico',
    title: 'Guia Orientativo: Tratamento de Dados Pessoais pelo Poder Público e Enunciados',
    shortTag: 'Guia ANPD',
    organ: 'Agência Nacional de Proteção de Dados (ANPD)',
    summary:
      'Orientações oficiais sobre como conciliar a transparência da LAI com a proteção de dados da LGPD e o tratamento de dados de crianças e adolescentes (Enunciado nº 1/2023).',
    url: 'https://www.gov.br/anpd/pt-br/documentos-e-publicacoes',
  },
  {
    id: 'cartilha-certbr',
    title: 'Cartilha de Segurança para Internet',
    shortTag: 'Segurança Digital',
    organ: 'CERT.br / NIC.br',
    summary:
      'Referência nacional em linguagem acessível sobre golpes (phishing, WhatsApp, QR Code), senhas fortes, autenticação em duas etapas e Wi-Fi público.',
    url: 'https://cartilha.cert.br/',
  },
  {
    id: 'portal-transparencia-pe',
    title: 'Portal da Transparência de Pernambuco',
    shortTag: 'Transparência PE',
    organ: 'SCGE-PE (Secretaria da Controladoria-Geral do Estado)',
    summary:
      'Canal oficial para consultar gastos públicos, obras, contratos, convênios e servidores do Poder Executivo Estadual (transparência ativa).',
    url: 'https://www.transparencia.pe.gov.br/',
  },
  {
    id: 'ouvidoria-pe',
    title: 'Ouvidoria-Geral do Estado de Pernambuco (e-SIC / LAI)',
    shortTag: 'Ouvidoria PE',
    organ: 'SCGE-PE / Ouvidoria-Geral (Disque 162)',
    summary:
      'Canal oficial para registrar pedidos de acesso à informação (LAI), denúncias com sigilo de identidade, reclamações e elogios sobre serviços públicos de PE.',
    url: 'https://www.ouvidoria.pe.gov.br/',
  },
];
