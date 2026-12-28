import { GlossaryEntry } from '../types/game';

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'lgpd-minimizacao',
    term: 'Princípio da Necessidade (Coleta Mínima)',
    category: 'LGPD',
    shortDefinition:
      'Órgãos públicos e empresas só devem pedir os dados pessoais estritamente necessários para a finalidade do serviço.',
    practicalTip:
      'Antes de informar CPF, endereço ou telefone, pergunte: "Para que esse dado será usado?". No setor público, evite formulários que pedem dados sem relação com o atendimento.',
    legalReference: 'LGPD — Lei nº 13.709/2018, Art. 6º, III',
  },
  {
    id: 'lgpd-titular',
    term: 'Direitos do Titular de Dados',
    category: 'LGPD',
    shortDefinition:
      '"Titular" é a pessoa natural a quem os dados pessoais pertencem. Você tem direito a confirmar, acessar, corrigir, exportar (portabilidade) e pedir a eliminação de dados tratados de forma inadequada.',
    practicalTip:
      'Em Pernambuco, você pode exercer seus direitos de titular perante os órgãos estaduais por meio da Ouvidoria e do Encarregado pelo Tratamento de Dados Pessoais (DPO) do órgão.',
    legalReference: 'LGPD — Art. 5º, V e Art. 18; Decreto Estadual de PE nº 49.265/2020',
  },
  {
    id: 'lgpd-sensiveis',
    term: 'Dados Pessoais Sensíveis (Saúde, Biometria, etc.)',
    category: 'LGPD',
    shortDefinition:
      'Dados sobre saúde, origem racial/étnica, convicção religiosa, opinião política, filiação sindical, vida sexual ou dados genéticos/biométricos. Exigem proteção reforçada.',
    practicalTip:
      'Resultados de exames, prontuários e diagnósticos na UPA ou hospital nunca devem ser compartilhados em grupos informais ou deixados visíveis no balcão.',
    legalReference: 'LGPD — Art. 5º, II e Art. 11',
  },
  {
    id: 'lgpd-criancas',
    term: 'Dados de Crianças e Adolescentes',
    category: 'LGPD',
    shortDefinition:
      'O tratamento de dados de crianças (menores de 12 anos) e adolescentes deve sempre atender ao seu melhor interesse. Além de bases legais como políticas públicas e obrigação legal (ex.: escola e saúde), quando depender de consentimento para crianças, exige autorização específica e em destaque de pelo menos um dos pais ou responsável legal.',
    practicalTip:
      'Escolas estaduais devem obter autorização formal antes de publicar fotos de estudantes em redes sociais e jamais expor planilhas de matrícula em locais públicos.',
    legalReference: 'LGPD — Art. 14; Enunciado CD/ANPD nº 1/2023',
  },
  {
    id: 'eca-digital',
    term: 'ECA Digital (Lei nº 15.211/2025)',
    category: 'LGPD',
    shortDefinition:
      'Estatuto Digital da Criança e do Adolescente (em vigor desde 17/03/2026). Vale para redes sociais, apps, jogos e portais direcionados ou de acesso provável por menores de 18 anos, exigindo verificação confiável de idade, privacidade máxima por padrão e supervisão parental.',
    practicalTip:
      'Proíbe caixas de recompensa por sorte (loot boxes) em jogos para menores, veda publicidade por perfilamento comercial de crianças e adolescentes e monetização de adultização, com fiscalização da ANPD.',
    legalReference: 'Lei Federal nº 15.211/2025 (ECA Digital) e ECA (Lei nº 8.069/1990)',
  },
  {
    id: 'lgpd-incidente',
    term: 'Incidente de Segurança e Vazamento de Dados',
    category: 'LGPD',
    shortDefinition:
      'Qualquer evento que comprometa a confidencialidade, integridade ou disponibilidade de dados pessoais (ex.: envio de planilha errada, furto de notebook, ataque phishing).',
    practicalTip:
      'Servidores públicos de PE devem comunicar imediatamente a equipe de TI e o Encarregado de Dados (DPO) do órgão, seguindo as orientações da SCGE-PE, para contenção rápida.',
    legalReference: 'LGPD — Art. 48; Decreto PE nº 49.265/2020',
  },
  {
    id: 'lai-prazos',
    term: 'Prazos da LAI (20 + 10 dias)',
    category: 'LAI',
    shortDefinition:
      'Quando a informação solicitada não puder ser entregue de imediato, o órgão público tem até 20 dias corridos para responder, prorrogáveis por mais 10 dias mediante justificativa expressa.',
    practicalTip:
      'O cidadão não precisa justificar o motivo do pedido de acesso à informação pública. O pedido pode ser feito online pela Ouvidoria/e-SIC do Estado.',
    legalReference: 'LAI — Lei nº 12.527/2011, Art. 11; Lei Estadual de PE nº 14.804/2012',
  },
  {
    id: 'lai-tarjamento',
    term: 'Tarjamento (Acesso Parcial) × Anonimização',
    category: 'LAI',
    shortDefinition:
      'Tarjamento é ocultar trechos pessoais ou sigilosos (como CPF, endereço ou telefone) de um documento público para garantir acesso parcial sem negar o documento inteiro. Já a anonimização (LGPD) é um processo técnico que, com meios razoáveis disponíveis, impede associar o dado a uma pessoa (sem reversão por esforços razoáveis).',
    practicalTip:
      'Na LAI, a regra é a publicidade: se um contrato ou processo contém um CPF, tarje o dado pessoal e entregue o restante da informação pública.',
    legalReference: 'LAI — Art. 7º, § 2º e Art. 31; LGPD — Art. 5º, XI e Art. 12',
  },
  {
    id: 'lai-transparencia',
    term: 'Transparência Ativa × Transparência Passiva',
    category: 'LAI',
    shortDefinition:
      'Transparência Ativa é quando o governo publica dados por iniciativa própria (como no Portal da Transparência de PE). Transparência Passiva é quando o cidadão solicita uma informação específica ao órgão.',
    practicalTip:
      'Antes de abrir um pedido formal, vale consultar o Portal da Transparência de Pernambuco — gastos públicos, obras, contratos e convênios costumam estar disponíveis para consulta aberta.',
    legalReference: 'LAI — Arts. 8º e 10; Lei Estadual de PE nº 14.804/2012',
  },
  {
    id: 'ouvidoria-sigilo',
    term: 'Sigilo da Identidade do Denunciante',
    category: 'LAI',
    shortDefinition:
      'Quem faz uma denúncia na Ouvidoria tem direito à preservação de sua identidade e de dados que possam identificá-lo, protegendo-o contra retaliações.',
    practicalTip:
      'Servidores que encaminham denúncias para apuração devem remover nome, CPF, telefone e e-mail do denunciante antes de repassar o relato à área investigada.',
    legalReference: 'Lei nº 13.460/2017, Art. 10, § 7º; LAI — Art. 31; Decreto Federal nº 10.153/2019 (referência)',
  },
  {
    id: 'seg-phishing',
    term: 'Phishing e Engenharia Social',
    category: 'Segurança',
    shortDefinition:
      'Golpes que usam mensagens falsas (WhatsApp, SMS ou e-mail) fingindo ser um órgão público, banco ou chefia para criar urgência e roubar senhas, códigos ou dinheiro.',
    practicalTip:
      'Desconfie de links encurtados, erros de domínio (ex.: "pe-gov-br.xyz" em vez de ".pe.gov.br") e pedidos urgentes de código de verificação ou PIX.',
    legalReference: 'Boas Práticas de Segurança da Informação (ISO/IEC 27001 / Gov.br)',
  },
  {
    id: 'seg-mesa-limpa',
    term: 'Política de Mesa Limpa e Tela Bloqueada',
    category: 'Segurança',
    shortDefinition:
      'Prática de não deixar senhas anotadas, documentos com dados pessoais expostos na mesa ou impressora, nem sair da estação de trabalho com o computador desbloqueado.',
    practicalTip:
      'Ao levantar da mesa no órgão público, pressione Win + L (Windows) ou Ctrl + Cmd + Q (Mac) para bloquear a tela e guarde processos físicos em gaveta fechada.',
    legalReference: 'LGPD — Art. 46 (Medidas de segurança técnicas e administrativas)',
  },
  {
    id: 'seg-wifi-qr',
    term: 'Wi-Fi Público e QR Codes Suspeitos',
    category: 'Segurança',
    shortDefinition:
      'Redes Wi-Fi abertas sem senha e adesivos de QR Code adulterados podem interceptar dados ou redirecionar o celular para páginas falsas.',
    practicalTip:
      'Evite acessar aplicativos bancários ou digitar senhas em Wi-Fi aberto. Ao escanear um QR Code na rua ou na feira, confira sempre o endereço (URL) antes de clicar.',
    legalReference: 'Cartilha de Segurança para Internet — CERT.br',
  },
  {
    id: 'pe-orgaos',
    term: 'Órgãos e Siglas de Pernambuco',
    category: 'Pernambuco',
    shortDefinition:
      'Expresso Cidadão (centrais integradas de serviços públicos), UPA (Unidade de Pronto Atendimento), GRE (Gerência Regional de Educação), RMR (Região Metropolitana do Recife), SEI-PE (Sistema Eletrônico de Informações de PE) e SCGE-PE (Secretaria da Controladoria-Geral do Estado).',
    practicalTip:
      'Em caso de dúvida real sobre proteção de dados ou acesso à informação no Executivo estadual, procure a Ouvidoria Geral do Estado ou a SCGE-PE.',
    legalReference: 'Decreto PE nº 49.265/2020 e Lei PE nº 14.804/2012',
  },
];
