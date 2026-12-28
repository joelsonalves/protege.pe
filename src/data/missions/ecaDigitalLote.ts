import { Mission } from '../../types/game';

/**
 * LOTE ECA DIGITAL — Lei Federal nº 15.211/2025 (em vigor desde 17/03/2026)
 * 4 missões 100% únicas (2 Cidadão + 2 Servidor = 12 desafios distintos)
 */
export const ECA_DIGITAL_MISSIONS: Mission[] = [
  // =========================================================================
  // CIDADÃO 1 — REDES SOCIAIS, VERIFICAÇÃO DE IDADE E LOOT BOXES
  // =========================================================================
  {
    id: 'c4-eca-digital-familia',
    title: 'ECA Digital em Família: Redes e Jogos',
    subtitle: 'Verificação de idade, supervisão parental e proibição de loot boxes em jogos.',
    regionId: 'capital',
    role: 'cidadao',
    locationName: 'Convivência Digital — Recife / Olinda',
    sceneTheme: 'olinda',
    estimatedMinutes: 3,
    competencies: [
      'Verificação de Idade (ECA Digital)',
      'Supervisão Parental e Contas Vinculadas',
      'Proibição de Loot Boxes para Menores',
    ],
    scenes: [
      {
        id: 'c4-eca-1',
        format: 'dialogue',
        locationLabel: 'Olinda • Criação de Conta em Rede Social',
        speaker: 'Pai de Adolescente',
        speakerRole: 'Família Pernambucana',
        narrative:
          'Seu filho de 13 anos quer criar uma conta em uma rede social. O aplicativo apenas pergunta "digite sua data de nascimento", sem nenhum mecanismo confiável de verificação nem vínculo com os pais. O que mudou com o ECA Digital (Lei nº 15.211/2025)?',
        choices: [
          {
            id: 'a',
            label: 'Não basta autodeclaração: a lei exige verificação confiável e vínculo com responsáveis.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Exato! O ECA Digital pôs fim à mera autodeclaração de idade e exige mecanismos confiáveis de aferição, além da vinculação obrigatória de contas em redes sociais aos responsáveis legais para menores de 16 anos.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Verificação de idade e supervisão parental.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'Qualquer criança pode mentir a data de nascimento porque a lei não trata disso.',
            quality: 'risky',
            xp: -20,
            consequence:
              'Incorreto! O ECA Digital obriga plataformas e lojas de apps a adotarem verificação eficaz de idade e ferramentas de supervisão.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'Basta o adolescente prometer verbalmente que só vai usar a rede por 1 hora.',
            quality: 'partial',
            xp: -10,
            consequence:
              'Conversar em família é ótimo, mas o ECA Digital também garante ferramentas técnicas de controle parental e contas vinculadas.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Ferramentas de supervisão parental.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'd',
            label: 'Empresto minha conta de adulto para o meu filho de 13 anos usar livremente.',
            quality: 'critical',
            xp: -40,
            consequence:
              'Usar conta de adulto desativa todas as proteções infantis por padrão e expõe o adolescente a conteúdos e contatos impróprios.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) e ECA — Proteção integral.',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
      {
        id: 'c4-eca-2',
        format: 'dialogue',
        locationLabel: 'Olinda • Jogo Eletrônico no Celular',
        speaker: 'Criança de 11 anos',
        speakerRole: 'Jogos Online',
        narrative:
          'Um jogo de celular muito popular entre crianças oferece "caixas misteriosas pagas" (loot boxes) em que o jogador paga dinheiro real sem saber qual prêmio aleatório vai sair. O que o ECA Digital estabelece sobre isso?',
        choices: [
          {
            id: 'a',
            label: 'Caixas de recompensa por sorte (loot boxes) são proibidas em jogos para menores.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Correto! O ECA Digital veda loot boxes em jogos direcionados ou de acesso provável por crianças e adolescentes, por estimularem comportamento semelhante a jogos de azar.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Proibição de caixas de recompensa (loot boxes).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'São totalmente liberadas para qualquer idade se o jogo tiver gráficos coloridos.',
            quality: 'risky',
            xp: -20,
            consequence:
              'Falso! A proibição alcança tanto jogos feitos para crianças quanto os de acesso provável por elas.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'Deixo meu cartão de crédito salvo no jogo para a criança comprar quantas caixas quiser.',
            quality: 'critical',
            xp: -40,
            consequence:
              'Além de ser prática vedada a menores, deixar cartão salvo sem senha/aprovação parental gera gastos altos e exposição financeira.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) e Boas Práticas de Controle Parental.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'd',
            label: 'Bloqueio compras no celular, mas sem saber que loot boxes já são proibidas por lei.',
            quality: 'partial',
            xp: -10,
            consequence:
              'Bloquear compras no aparelho é uma boa proteção, mas vale saber que o ECA Digital proíbe a própria oferta de loot boxes para menores em qualquer celular, console ou computador.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Abrangência multidispositivo.',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
      {
        id: 'c4-eca-3',
        format: 'dialogue',
        locationLabel: 'Olinda • Ferramentas de Supervisão Parental',
        speaker: 'Mãe de Estudante',
        speakerRole: 'Acompanhamento Familiar',
        narrative:
          'Com o ECA Digital, quais recursos as plataformas digitais e lojas de aplicativos precisam oferecer de forma fácil e acessível aos pais ou responsáveis?',
        choices: [
          {
            id: 'a',
            label: 'Limites de tempo de tela, bloqueio de conteúdos e gestão de contatos/privacidade.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Perfeito! O ECA Digital torna obrigatórias ferramentas claras de supervisão parental e contas vinculadas.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Controle e supervisão parental.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'Apenas um link escondido em inglês para excluir a conta depois de 30 dias.',
            quality: 'risky',
            xp: -20,
            consequence:
              'As ferramentas precisam ser acessíveis, transparentes e fáceis de usar em português.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'Nenhuma ferramenta: a responsabilidade é exclusivamente dos pais, sem dever das plataformas.',
            quality: 'critical',
            xp: -40,
            consequence:
              'O ECA Digital estabelece responsabilidade compartilhada entre família, Estado, sociedade e empresas de tecnologia.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) e CF/88, Art. 227.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'd',
            label: 'Apenas aviso de classificação indicativa na entrada, sem controles de tempo ou contatos.',
            quality: 'partial',
            xp: -10,
            consequence:
              'A classificação indicativa ajuda, mas o ECA Digital exige ferramentas práticas e acessíveis de supervisão parental (tempo de tela, bloqueio e gestão de contatos).',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CIDADÃO 2 — PRIVACIDADE POR PADRÃO, PUBLICIDADE INFANTIL E DENÚNCIA
  // =========================================================================
  {
    id: 'c4-eca-digital-protecao',
    title: 'ECA Digital: Privacidade e Denúncia',
    subtitle: 'Privacidade por padrão, fim do perfilamento comercial infantil e remoção rápida.',
    regionId: 'agreste',
    role: 'cidadao',
    locationName: 'Cidadania Digital — Caruaru',
    sceneTheme: 'feira',
    estimatedMinutes: 3,
    competencies: [
      'Privacidade por Padrão (Privacy by Default)',
      'Vedação de Perfilamento Comercial Infantil',
      'Remoção Rápida e Fiscalização (ANPD)',
    ],
    scenes: [
      {
        id: 'c4-eca-4',
        format: 'dialogue',
        locationLabel: 'Caruaru • Nova Conta de Adolescente',
        speaker: 'Configurações Iniciais',
        speakerRole: 'Privacidade por Padrão',
        narrative:
          'Ao criar uma conta para um adolescente, qual deve ser a configuração de fábrica (por padrão) exigida pelo ECA Digital?',
        choices: [
          {
            id: 'a',
            label: 'Nível máximo de privacidade: perfil fechado, sem GPS público e sem estranhos.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Exato! O ECA Digital exige Privacy/Safety by Default — a conta já nasce no modo mais seguro possível.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Privacidade e segurança por padrão.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'Perfil aberto para todo o mundo, com localização ligada e mensagens de desconhecidos.',
            quality: 'risky',
            xp: -20,
            consequence:
              'Isso contraria frontalmente o ECA Digital e expõe o menor a aliciamento e rastreamento.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'Ocultar apenas o telefone por padrão, deixando localização e mensagens abertas.',
            quality: 'partial',
            xp: -10,
            consequence:
              'Proteger só o telefone é insuficiente: o ECA Digital exige configuração mais protetiva por padrão (perfil fechado, sem geolocalização pública e com restrição de contatos).',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Safety by Default.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'd',
            label: 'Publicação automática de nome completo, escola e telefone na biografia.',
            quality: 'critical',
            xp: -40,
            consequence:
              'Exposição gravíssima de dados pessoais de menores de idade!',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) e LGPD, Art. 14.',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
      {
        id: 'c4-eca-5',
        format: 'dialogue',
        locationLabel: 'Caruaru • Anúncios e Perfilamento',
        speaker: 'Aplicativo de Vídeos',
        speakerRole: 'Publicidade Infantil',
        narrative:
          'Um aplicativo rastreia o humor, os cliques e o histórico de uma criança de 10 anos para exibir anúncios comerciais personalizados e impulsionar conteúdo de "adultização". Isso é permitido?',
        choices: [
          {
            id: 'a',
            label: 'Não: o ECA Digital proíbe perfilamento comercial e monetização de adultização.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Correto! É vedado usar análise comportamental/emocional para direcionar publicidade a menores e monetizar a erotização precoce.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Vedação ao perfilamento comercial e à adultização.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'Sim, desde que o anúncio apareça entre desenhos animados educativos.',
            quality: 'risky',
            xp: -20,
            consequence:
              'Rastreamento comportamental para direcionar publicidade a crianças é proibido pelo ECA Digital.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'Sim, porque aplicativos gratuitos estrangeiros não precisam cumprir leis brasileiras.',
            quality: 'critical',
            xp: -40,
            consequence:
              'O ECA Digital alcança também plataformas sediadas no exterior que atendam usuários no Brasil!',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Alcance territorial.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'd',
            label: 'É proibido apenas para crianças até 12 anos, mas liberado para adolescentes.',
            quality: 'partial',
            xp: -10,
            consequence:
              'Atenção: embora na LGPD o consentimento parental específico foque em crianças (menores de 12 anos), no ECA Digital a proibição ao perfilamento comercial protege crianças e adolescentes (menores de 18 anos).',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
      {
        id: 'c4-eca-6',
        format: 'dialogue',
        locationLabel: 'Caruaru • Denúncia de Conteúdo Abusivo',
        speaker: 'Responsável Legal',
        speakerRole: 'Proteção Urgente',
        narrative:
          'Você identifica em uma plataforma conteúdo de aliciamento ou exploração envolvendo menores. O que o ECA Digital garante ao denunciar?',
        choices: [
          {
            id: 'a',
            label: 'Dever de remoção rápida pela plataforma e atuação da ANPD e autoridades.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Exato! O Art. 29 do ECA Digital impõe retirada imediata mediante notificação (independentemente de ordem judicial) para casos graves como exploração infantil, além da denúncia à Polícia, MP, Disque 100 e ANPD.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Combate a conteúdos ilícitos e fiscalização.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'A plataforma nunca precisa remover nada sem esperar anos por uma sentença final.',
            quality: 'risky',
            xp: -20,
            consequence:
              'Para crimes graves como exploração e abuso sexual infantil, a lei impõe remoção célere e medidas imediatas.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'Compartilhar o link do conteúdo criminoso em grupos para todo mundo denunciar.',
            quality: 'critical',
            xp: -40,
            consequence:
              'Jamais compartilhe ou baixe conteúdo de exploração infantil! Denuncie direto na plataforma, Polícia ou Disque 100.',
            legalBasis: 'ECA (Lei nº 8.069/1990) e ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'd',
            label: 'Apenas silenciar o perfil sem usar o canal oficial de denúncia.',
            quality: 'partial',
            xp: -10,
            consequence:
              'Silenciar tira da sua tela, mas denunciar aciona a remoção e protege outras crianças e adolescentes.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SERVIDOR 1 — ECA DIGITAL NA REDE ESTADUAL DE ENSINO (GRE / ESCOLAS)
  // =========================================================================
  {
    id: 's4-eca-digital-escolas',
    title: 'ECA Digital na Rede Estadual de Ensino',
    subtitle: 'Apps educacionais seguros, fim do perfilamento na escola e orientação às famílias.',
    regionId: 'sertao',
    role: 'servidor',
    locationName: 'GRE / Escola Estadual — Petrolina',
    sceneTheme: 'escola',
    estimatedMinutes: 3,
    competencies: [
      'Contratação de EdTechs sob o ECA Digital',
      'Proteção contra Perfilamento Escolar',
      'Orientação à Comunidade Escolar',
    ],
    scenes: [
      {
        id: 's4-eca-1',
        format: 'dialogue',
        locationLabel: 'Petrolina • Seleção de Aplicativo Educacional',
        speaker: 'Equipe de Tecnologia Educacional',
        speakerRole: 'Secretaria de Educação / GRE',
        narrative:
          'A rede estadual avalia adotar uma plataforma digital gratuita para alunos do Ensino Fundamental que usa os dados de navegação dos estudantes para exibir anúncios comerciais direcionados. Qual deve ser o parecer?',
        choices: [
          {
            id: 'a',
            label: 'Reprovar: o ECA Digital proíbe perfilamento comercial de crianças e adolescentes.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Decisão certeira! Plataformas escolares não podem rastrear comportamento de estudantes para publicidade direcionada.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) e LGPD, Art. 14.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'Aprovar sem restrições porque a plataforma não cobra mensalidade do Estado.',
            quality: 'risky',
            xp: -20,
            consequence:
              'Quando uma plataforma gratuita monetiza dados comportamentais de menores, viola tanto o ECA Digital quanto a LGPD!',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) e LGPD, Art. 14.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'Aprovar e pedir que os estudantes criem contas declarando ter mais de 18 anos.',
            quality: 'critical',
            xp: -40,
            consequence:
              'Incentivar fraude etária burla as proteções legais do ECA Digital e expõe os estudantes!',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Verificação de idade.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'd',
            label: 'Adotar a plataforma sem ler os termos, apenas desativando o som dos anúncios.',
            quality: 'partial',
            xp: -10,
            consequence:
              'Tirar o som não impede a coleta comportamental nem o direcionamento publicitário vedado em lei.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
      {
        id: 's4-eca-2',
        format: 'dialogue',
        locationLabel: 'Petrolina • Jogo Pedagógico na Escola',
        speaker: 'Coordenação Pedagógica',
        speakerRole: 'Gamificação Escolar',
        narrative:
          'Ao desenvolver ou contratar um jogo educativo para estudantes da rede estadual, qual característica é PROIBIDA pelo ECA Digital?',
        choices: [
          {
            id: 'a',
            label: 'Incluir caixas pagas de recompensa aleatória (loot boxes) ou coleta excessiva.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Correto! Gamificação saudável usa pontos, missões e conquistas transparentes — nunca loot boxes pagas nem rastreamento abusivo.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Vedação a loot boxes e privacidade por padrão.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'Oferecer medalhas virtuais gratuitas quando o aluno conclui exercícios de estudo.',
            quality: 'risky',
            xp: -20,
            consequence:
              'Medalhas educativas gratuitas são permitidas! O que o ECA Digital proíbe são mecanismos pagos baseados em sorte (loot boxes).',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'Disponibilizar recursos de acessibilidade e controle parental para os responsáveis.',
            quality: 'critical',
            xp: -40,
            consequence:
              'Acessibilidade e supervisão parental são justamente incentivadas e exigidas pela lei!',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'd',
            label: 'Exigir compras opcionais sem controle parental (mesmo sem sorteio aleatório).',
            quality: 'partial',
            xp: -10,
            consequence:
              'Compras sem controle parental são um risco real que exige supervisão, mas a proibição absoluta do ECA Digital em jogos recai especificamente sobre caixas de recompensa por sorte (loot boxes) e coleta abusiva.',
            legalBasis: 'LGPD, Art. 6º, III e ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
      {
        id: 's4-eca-3',
        format: 'dialogue',
        locationLabel: 'Petrolina • Reunião com Pais e Responsáveis',
        speaker: 'Gestor Escolar',
        speakerRole: 'Responsabilidade Compartilhada',
        narrative:
          'Um pai pergunta na reunião da escola se, com a entrada em vigor do ECA Digital, a família ainda precisa acompanhar o uso do celular dos filhos. Qual orientação passar?',
        choices: [
          {
            id: 'a',
            label: 'Sim: a proteção é dever compartilhado entre família, Estado, escola e plataformas.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Excelente! A lei dá ferramentas de supervisão e cobra deveres das empresas, fortalecendo — e não substituindo — o cuidado familiar.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) e CF/88, Art. 227.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'Não: agora as empresas resolvem tudo sozinhas e pais não precisam orientar.',
            quality: 'risky',
            xp: -20,
            consequence:
              'O diálogo e o acompanhamento dos responsáveis continuam essenciais junto às ferramentas de supervisão parental.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Responsabilidade compartilhada.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'A lei proíbe qualquer jovem menor de 18 anos de usar a internet para estudar.',
            quality: 'critical',
            xp: -40,
            consequence:
              'Falso! O ECA Digital promove o acesso seguro e adequado à idade, protegendo direitos no ambiente digital.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'd',
            label: 'Apenas o Conselho Tutelar pode orientar famílias sobre celulares e redes.',
            quality: 'partial',
            xp: -10,
            consequence:
              'A escola, a família, o Estado e toda a sociedade compartilham o papel educativo de proteção digital.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) e ECA.',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SERVIDOR 2 — ECA DIGITAL EM PORTAIS, APPS E ATENDIMENTO DO ESTADO DE PE
  // =========================================================================
  {
    id: 's4-eca-digital-servicos',
    title: 'ECA Digital em Portais e Apps de PE',
    subtitle: 'Design seguro por padrão em serviços públicos, redes oficiais e encaminhamento.',
    regionId: 'estadual',
    role: 'servidor',
    locationName: 'Serviços Digitais — Governo de PE',
    sceneTheme: 'lai-lab',
    estimatedMinutes: 3,
    competencies: [
      'Safety by Design em Portais Públicos',
      'Comunicação Oficial sem Exposição de Menores',
      'Rede de Proteção e Fiscalização (ANPD)',
    ],
    scenes: [
      {
        id: 's4-eca-4',
        format: 'dialogue',
        locationLabel: 'Recife • Desenvolvimento de Portal Juvenil',
        speaker: 'Analista de Sistemas de PE',
        speakerRole: 'Projeto Digital Estadual',
        narrative:
          'O Estado vai lançar um portal de esportes e cultura com acesso provável de crianças e adolescentes. Qual exigência do ECA Digital deve guiar o desenvolvimento?',
        choices: [
          {
            id: 'a',
            label: 'Aplicar privacidade e segurança por padrão, coleta mínima e linguagem clara.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Perfeito! O ECA Digital alcança qualquer serviço digital direcionado ou de acesso provável por menores, exigindo proteção desde a concepção.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) e LGPD, Art. 14 e Art. 46, § 2º.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'Abrir um chat livre entre desconhecidos sem moderação nem filtro de segurança.',
            quality: 'risky',
            xp: -20,
            consequence:
              'Chats abertos sem controle de interação criam risco direto de aliciamento e cyberbullying!',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Mitigação de riscos.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'Instalar rastreadores de anúncios comerciais no portal para gerar receita extra.',
            quality: 'critical',
            xp: -40,
            consequence:
              'Além de inadequado para um portal público, o perfilamento comercial de menores é vedado pelo ECA Digital.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'd',
            label: 'Escrever termos de uso apenas em linguagem jurídica complexa sem explicação simples.',
            quality: 'partial',
            xp: -10,
            consequence:
              'Tanto a LGPD (Art. 14, § 6º) quanto o ECA Digital exigem informações claras e adequadas à compreensão do público infantojuvenil e de seus responsáveis.',
            legalBasis: 'LGPD, Art. 14, § 6º e ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
      {
        id: 's4-eca-5',
        format: 'dialogue',
        locationLabel: 'Recife • Redes Sociais Oficiais do Órgão',
        speaker: 'Assessoria de Comunicação',
        speakerRole: 'Campanha Institucional',
        narrative:
          'Ao divulgar ações estaduais envolvendo adolescentes nas redes sociais oficiais, qual cuidado respeita o ECA Digital e a LGPD?',
        choices: [
          {
            id: 'a',
            label: 'Ter autorização formal, preservar dignidade e evitar exposição ou adultização.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Conduta exemplar! Une respeito à imagem, autorização adequada e proteção contra qualquer exposição indevida.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025), ECA e LGPD, Art. 14.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'Impulsionar vídeos expondo situações constrangedoras de jovens para dar engajamento.',
            quality: 'risky',
            xp: -20,
            consequence:
              'Viola frontalmente a dignidade, o melhor interesse e as vedações do ECA e do ECA Digital!',
            legalBasis: 'ECA (Lei nº 8.069/1990) e ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'Publicar nome completo, escola e bairro de menores em situação de vulnerabilidade.',
            quality: 'critical',
            xp: -40,
            consequence:
              'Jamais identifique menores em situação de vulnerabilidade ou acolhimento em redes públicas!',
            legalBasis: 'ECA, Art. 17 e LGPD, Art. 14.',
            glossaryTopicId: 'lgpd-criancas',
          },
          {
            id: 'd',
            label: 'Postar fotos de adolescentes sem checar autorização e desativar comentários.',
            quality: 'partial',
            xp: -10,
            consequence:
              'Fechar comentários ajuda, mas não dispensa autorização nem avaliação cuidadosa do melhor interesse.',
            legalBasis: 'LGPD, Art. 14 e ECA Digital.',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
      {
        id: 's4-eca-6',
        format: 'dialogue',
        locationLabel: 'Recife • Fiscalização e Encaminhamento',
        speaker: 'Ouvidoria / Gestão Pública',
        speakerRole: 'Rede de Proteção',
        narrative:
          'Qual órgão atua na coordenação e fiscalização do ECA Digital junto ao Sistema de Garantia de Direitos, e o que fazer se um servidor receber relato de violência digital contra criança?',
        choices: [
          {
            id: 'a',
            label: 'A ANPD fiscaliza o ECA Digital; casos de violência vão à Polícia, MP e Conselho Tutelar.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Correto! A ANPD fiscaliza o cumprimento da lei pelas plataformas, enquanto violações concretas contra crianças acionam imediatamente a rede de proteção e autoridades policiais/MP.',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) e ECA (Lei nº 8.069/1990).',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'b',
            label: 'Ninguém fiscaliza o ECA Digital porque plataformas digitais não sofrem sanções.',
            quality: 'risky',
            xp: -20,
            consequence:
              'O ECA Digital prevê fiscalização pela ANPD e sanções severas a empresas infratoras, inclusive multas de até 10% do faturamento no Brasil (limitadas a R$ 50 milhões por infração).',
            legalBasis: 'ECA Digital (Lei nº 15.211/2025) — Fiscalização e sanções.',
            glossaryTopicId: 'eca-digital',
          },
          {
            id: 'c',
            label: 'O servidor deve investigar sozinho criando perfil falso na rede social.',
            quality: 'critical',
            xp: -40,
            consequence:
              'Investigação criminal cabe à Polícia e ao Ministério Público — o servidor deve preservar o sigilo e encaminhar oficialmente.',
            legalBasis: 'ECA e Lei nº 13.460/2017.',
            glossaryTopicId: 'ouvidoria-sigilo',
          },
          {
            id: 'd',
            label: 'Comunicar apenas à chefia imediata sem acionar Polícia, MP ou Conselho Tutelar.',
            quality: 'partial',
            xp: -10,
            consequence:
              'Avisar a chefia ajuda internamente, mas casos de violência contra crianças exigem encaminhamento imediato e prioritário às autoridades competentes (Polícia, MP e Conselho Tutelar).',
            legalBasis: 'CF/88, Art. 227, ECA Arts. 13 e 245, e ECA Digital (Lei nº 15.211/2025).',
            glossaryTopicId: 'eca-digital',
          },
        ],
      },
    ],
  },
];
