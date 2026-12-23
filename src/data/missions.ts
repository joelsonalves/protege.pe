import { Mission } from '../types/game';
import {
  GENERATED_CIDADAO_MISSIONS,
  GENERATED_SERVIDOR_MISSIONS,
} from './missionCatalog';

const FLAGSHIP_MISSIONS: Mission[] = [
  // =========================================================================
  // 1. CAPITAL & RMR — CIDADÃO
  // =========================================================================
  {
    id: 'capital-cidadao-expresso',
    title: 'Um Dia no Expresso Cidadão',
    subtitle: 'Coleta mínima de dados, golpe no WhatsApp e transparência no Recife Antigo.',
    regionId: 'capital',
    role: 'cidadao',
    locationName: 'Expresso Cidadão — Recife Antigo',
    sceneTheme: 'expresso',
    estimatedMinutes: 3,
    competencies: [
      'Princípio da Necessidade (LGPD)',
      'Detecção de Golpes em Mensagens',
      'Pedido de Informação via LAI',
    ],
    scenes: [
      {
        id: 'cap-cid-1',
        format: 'dialogue',
        locationLabel: 'Recife Antigo • Guichê de Atendimento',
        speaker: 'Atendente da Recepção',
        speakerRole: 'Recepção de Serviço Parceiro',
        narrative:
          'Você veio ao Expresso Cidadão (central integrada de serviços públicos de PE) tirar apenas a 2ª via da carteira de identidade. Antes da triagem, um promotor num estande vizinho pede seu CPF, renda familiar e nome da sua mãe para "uma pesquisa rápida de atendimento". O que você faz?',
        choices: [
          {
            id: 'a',
            label: 'Pergunto se o preenchimento é obrigatório para a 2ª via do RG e, não sendo, recuso fornecer dados extras.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Excelente! Você aplicou o princípio da necessidade: para tirar a 2ª via do RG, só os dados estritamente necessários ao serviço oficial devem ser coletados.',
            legalBasis: 'LGPD (Lei nº 13.709/2018), Art. 6º, III — Princípio da Necessidade (coleta mínima).',
            glossaryTopicId: 'lgpd-minimizacao',
          },
          {
            id: 'b',
            label: 'Informo apenas o CPF, mas não passo a renda familiar nem o nome da mãe.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Você reduziu parte do risco, mas ainda entregou seu CPF sem saber a finalidade exata nem quem controlará esse dado.',
            legalBasis: 'LGPD, Art. 6º, I e III — Finalidade específica e necessidade.',
            glossaryTopicId: 'lgpd-minimizacao',
          },
          {
            id: 'c',
            label: 'Passo todos os dados rapidamente para não perder minha senha na fila.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Atenção! Entregar CPF, renda e filiação a terceiros sem finalidade clara facilita cadastros indevidos e golpes de engenharia social.',
            legalBasis: 'LGPD, Art. 6º, III e Art. 9º — Direito à informação clara sobre a finalidade do tratamento.',
            glossaryTopicId: 'lgpd-minimizacao',
          },
        ],
      },
      {
        id: 'cap-cid-2',
        format: 'message',
        locationLabel: 'Recife • Mensagem recebida no celular',
        narrative:
          'Saindo do Expresso Cidadão, você recebe esta mensagem no WhatsApp enquanto espera o ônibus na Av. Guararapes. Como agir?',
        message: {
          channel: 'whatsapp',
          senderName: 'Atendimento Expresso PE (Conta Comercial)',
          senderAddress: '+55 81 99900-4412',
          timestamp: '14:22',
          body: 'URGENTE! Seu protocolo de RG será CANCELADO em 15 minutos por pendência de taxa. Clique abaixo e informe o código de 6 dígitos que chegou no seu SMS para liberar agora!',
          linkPreview: 'http://expresso-pe-taxas.vip/liberar-rg',
        },
        choices: [
          {
            id: 'a',
            label: 'Não clico no link, não passo o código de SMS, bloqueio o número e confiro o protocolo apenas no canal oficial (.pe.gov.br).',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Na mosca! Domínio suspeito (.vip), senso de urgência artificial e pedido de código de SMS são sinais clássicos de golpe (phishing e sequestro de conta).',
            legalBasis: 'Boas Práticas de Segurança da Informação — Prevenção a Phishing e Engenharia Social.',
            glossaryTopicId: 'seg-phishing',
          },
          {
            id: 'b',
            label: 'Abro o link só para ver se tem meu nome lá, mas não digito o código.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Não passar o código ajudou, mas abrir links suspeitos pode expor seu aparelho a páginas falsas ou downloads maliciosos.',
            legalBasis: 'Boas Práticas de Segurança Digital — Evitar clicar em domínios não oficiais.',
            glossaryTopicId: 'seg-phishing',
          },
          {
            id: 'c',
            label: 'Envio o código do SMS rápido para não perder o agendamento.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Cuidado! Esse código de 6 dígitos geralmente é usado por golpistas para clonar seu WhatsApp ou invadir sua conta Gov.br.',
            legalBasis: 'Boas Práticas de Segurança Digital — Códigos de verificação (2FA) são pessoais e intransferíveis.',
            glossaryTopicId: 'seg-phishing',
          },
        ],
      },
      {
        id: 'cap-cid-3',
        format: 'dialogue',
        locationLabel: 'Recife • Consulta sobre Serviços Públicos',
        speaker: 'Vizinho da Boa Vista',
        speakerRole: 'Cidadão Pernambucano',
        narrative:
          'Um vizinho comenta que queria saber quanto custou a reforma de uma praça estadual perto de casa, mas acha que "o governo só responde se a pessoa tiver advogado ou justificar o motivo". O que você explica a ele?',
        choices: [
          {
            id: 'a',
            label: 'Explico que qualquer cidadão pode consultar no Portal da Transparência ou pedir via LAI, sem precisar de advogado nem justificar o motivo.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Perfeito! A Lei de Acesso à Informação garante acesso gratuito, dispensa justificativa do motivo e tem prazo de resposta de até 20 dias (prorrogável por +10).',
            legalBasis: 'LAI (Lei nº 12.527/2011), Art. 10, § 3º e Art. 11; Lei Estadual de PE nº 14.804/2012.',
            glossaryTopicId: 'lai-prazos',
          },
          {
            id: 'b',
            label: 'Digo que ele pode pedir, mas precisa anexar uma justificativa formal explicando por que quer o valor.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Quase lá! Ele realmente pode pedir diretamente, mas a LAI proíbe exigir os motivos determinantes da solicitação de informações de interesse público.',
            legalBasis: 'LAI, Art. 10, § 3º — É vedada qualquer exigência relativa aos motivos da solicitação.',
            glossaryTopicId: 'lai-prazos',
          },
          {
            id: 'c',
            label: 'Concordo que valores de contratos públicos são sigilosos e só podem ser vistos por servidores.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Na verdade é o oposto: na administração pública, a publicidade é a regra e o sigilo é a exceção. Contratos e gastos públicos são informações abertas.',
            legalBasis: 'LAI, Art. 3º, I e Art. 8º — Observância da publicidade como preceito geral.',
            glossaryTopicId: 'lai-transparencia',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. CAPITAL & RMR — SERVIDOR PÚBLICO
  // =========================================================================
  {
    id: 'capital-servidor-palacio',
    title: 'Expediente na Secretaria Estadual',
    subtitle: 'Pedidos de LAI, tarjamento de dados pessoais e e-mail institucional no Recife.',
    regionId: 'capital',
    role: 'servidor',
    locationName: 'Secretaria Estadual — Recife',
    sceneTheme: 'palacio',
    estimatedMinutes: 3,
    competencies: [
      'Prazos da LAI (20 + 10 dias)',
      'Tarjamento / Acesso Parcial (LAI × LGPD)',
      'Defesa contra Phishing Institucional',
    ],
    scenes: [
      {
        id: 'cap-srv-1',
        format: 'document',
        locationLabel: 'Recife • Protocolo SEI-PE / Ouvidoria',
        narrative:
          'Você recebeu no SEI-PE (Sistema Eletrônico de Informações de Pernambuco) um pedido de acesso à informação sobre um contrato de manutenção predial. O contrato é público, mas traz o CPF e o endereço residencial de uma testemunha pessoa física. Como proceder?',
        document: {
          header: 'PEDIDO DE ACESSO À INFORMAÇÃO — e-SIC / OUVIDORIA PE',
          protocol: 'PE-LAI-2026-0418',
          requester: 'Cidadão solicitante',
          subject: 'Cópia integral do Contrato de Manutenção nº 18/2026',
          excerpt:
            'Contratada: Construtora Recife Ltda (CNPJ 12.345.678/0001-90)\nValor global: R$ 240.000,00\nTestemunha: José Silva — CPF: 123.456.789-00 — End.: Rua das Flores, 45, Olinda/PE',
        },
        choices: [
          {
            id: 'a',
            label: 'Fornecer o contrato com tarjamento (acesso parcial) sobre o CPF e o endereço residencial da testemunha, respeitando o prazo de 20 dias.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Irrepreensível! Você harmonizou a LAI e a LGPD: publicou a informação pública (empresa, valor, objeto) e tarjou os dados pessoais desnecessários da testemunha.',
            legalBasis: 'LAI, Art. 7º, § 2º (acesso parcial mediante tarjamento) e Art. 31; LGPD, Art. 23.',
            glossaryTopicId: 'lai-tarjamento',
          },
          {
            id: 'b',
            label: 'Negar o pedido inteiro alegando que a LGPD proíbe divulgar qualquer documento que contenha CPF.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Erro comum! A LGPD não serve de escudo para negar documentos públicos inteiros. Quando há dados pessoais misturados, aplica-se o tarjamento (acesso parcial).',
            legalBasis: 'LAI, Art. 7º, § 2º — É assegurado o acesso à parte não sigilosa por meio de certidão, extrato ou cópia com ocultação da parte sob sigilo.',
            glossaryTopicId: 'lai-tarjamento',
          },
          {
            id: 'c',
            label: 'Enviar o PDF original sem tarjar nada, pois contratos administrativos são sempre 100% públicos.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Atenção: o contrato é público, mas expor CPF e endereço residencial de uma testemunha viola a privacidade e o princípio da minimização.',
            legalBasis: 'LAI, Art. 31 e LGPD, Art. 6º, III — Proteção da informação pessoal relativa à intimidade e vida privada.',
            glossaryTopicId: 'lai-tarjamento',
          },
        ],
      },
      {
        id: 'cap-srv-2',
        format: 'dialogue',
        locationLabel: 'Recife • Setor de Transparência',
        speaker: 'Colega de Equipe',
        speakerRole: 'Analista Administrativo',
        narrative:
          'Faltam 2 dias para vencer o prazo inicial de 20 dias de outro pedido de LAI complexo, que depende de levantamento em arquivos antigos do interior. Seu colega sugere deixar vencer e responder quando der. Qual é o procedimento legal?',
        choices: [
          {
            id: 'a',
            label: 'Registrar formalmente a prorrogação por mais 10 dias antes do vencimento, apresentando justificativa expressa ao solicitante.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Correto! A LAI prevê exatamente essa prorrogação de +10 dias corridos quando há justificativa expressa comunicada ao cidadão antes do fim dos 20 dias.',
            legalBasis: 'LAI, Art. 11, § 2º; Lei Estadual de PE nº 14.804/2012.',
            glossaryTopicId: 'lai-prazos',
          },
          {
            id: 'b',
            label: 'Responder "informação inexistente" agora para zerar o prazo e depois mandar por fora.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Jamais! Prestar informação falsa ou recusar fornecimento indevidamente pode gerar responsabilização administrativa do agente público.',
            legalBasis: 'LAI, Art. 32 — Condutas ilícitas que ensejam responsabilidade do agente público.',
            glossaryTopicId: 'lai-prazos',
          },
          {
            id: 'c',
            label: 'Aguardar mais uma semana sem avisar o cidadão, já que o atraso é por bom motivo.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Sem a comunicação formal de prorrogação, o órgão descumpre o prazo legal da LAI e fica sujeito a recurso à Ouvidoria/SCGE-PE.',
            legalBasis: 'LAI, Art. 11, §§ 1º e 2º — Necessidade de justificativa expressa para prorrogação.',
            glossaryTopicId: 'lai-prazos',
          },
        ],
      },
      {
        id: 'cap-srv-3',
        format: 'message',
        locationLabel: 'Recife • E-mail Institucional',
        narrative:
          'Na sexta-feira às 16h50, chega o seguinte e-mail na sua caixa funcional. O que você faz?',
        message: {
          channel: 'email',
          senderName: 'Suporte SEI Pernambuco',
          senderAddress: 'suporte@sei-pe-atualizacao.com',
          timestamp: '16:50',
          subject: '[URGENTE] Sua conta SEI-PE será bloqueada hoje às 18h',
          body: 'Prezado servidor, detectamos inconsistência no seu cadastro. Clique no link abaixo e informe seu CPF, matrícula e senha do SEI-PE para evitar bloqueio imediato.',
          linkPreview: 'https://sei-pe-atualizacao.com/login-servidor',
        },
        choices: [
          {
            id: 'a',
            label: 'Não clico, não respondo e reporto imediatamente como tentativa de phishing à equipe de TI / Segurança da Informação do órgão.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Excelente reflexo! Domínio externo (.com em vez de .pe.gov.br), urgência no fim do expediente e pedido de senha denunciam phishing institucional.',
            legalBasis: 'LGPD, Art. 46 e Art. 48; Boas Práticas de Segurança da Informação no Setor Público.',
            glossaryTopicId: 'seg-phishing',
          },
          {
            id: 'b',
            label: 'Apenas apago o e-mail e sigo o expediente normalmente.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Você se protegeu, mas sem avisar a equipe de TI outros colegas da Secretaria podem cair no mesmo golpe.',
            legalBasis: 'Cultura de Prevenção a Incidentes — Decreto PE nº 49.265/2020.',
            glossaryTopicId: 'lgpd-incidente',
          },
          {
            id: 'c',
            label: 'Clico no link e atualizo minha senha logo para não perder acesso na segunda-feira.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Alto risco! Comprometer credenciais do SEI-PE pode expor processos sigilosos e dados pessoais de milhares de cidadãos pernambucanos.',
            legalBasis: 'LGPD, Art. 46 e Art. 48 — Prevenção e comunicação de incidentes de segurança.',
            glossaryTopicId: 'seg-phishing',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. AGRESTE (CARUARU) — CIDADÃO
  // =========================================================================
  {
    id: 'agreste-cidadao-feira',
    title: 'Saúde e Dia a Dia em Caruaru',
    subtitle: 'Sigilo de exames na UPA, QR Code na Feira de Caruaru e Wi-Fi público.',
    regionId: 'agreste',
    role: 'cidadao',
    locationName: 'UPA do Agreste & Feira de Caruaru',
    sceneTheme: 'feira',
    estimatedMinutes: 3,
    competencies: [
      'Proteção de Dados Sensíveis de Saúde',
      'Segurança em Wi-Fi Público e QR Codes',
      'Direitos do Titular (LGPD)',
    ],
    scenes: [
      {
        id: 'agr-cid-1',
        format: 'dialogue',
        locationLabel: 'Caruaru • UPA (Unidade de Pronto Atendimento)',
        speaker: 'Enfermeira da Triagem',
        speakerRole: 'Equipe de Saúde',
        narrative:
          'Após uma consulta na UPA em Caruaru, você percebe que o balcão deixou uma folha com o resultado de exame de sangue de outro paciente virada para cima, bem visível na fila. Qual é a postura mais cidadã e segura?',
        choices: [
          {
            id: 'a',
            label: 'Avisa discretamente a recepção para guardar o exame, pois dados de saúde são dados pessoais sensíveis protegidos pela LGPD.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Atitude exemplar! Dados de saúde são sensíveis (Art. 5º, II da LGPD) e merecem cuidado redobrado de quem atende e de toda a comunidade.',
            legalBasis: 'LGPD, Art. 5º, II e Art. 11 — Proteção reforçada a dados pessoais sensíveis (saúde).',
            glossaryTopicId: 'lgpd-sensiveis',
          },
          {
            id: 'b',
            label: 'Tira uma foto da folha para postar nas redes sociais reclamando da desorganização.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Cuidado! Fotografar e divulgar o exame de outra pessoa amplia ainda mais a violação da privacidade dela. O caminho correto é avisar a gestão ou a Ouvidoria sem expor o paciente.',
            legalBasis: 'LGPD, Art. 11 e proteção à intimidade — Não amplificar vazamentos de dados sensíveis.',
            glossaryTopicId: 'lgpd-sensiveis',
          },
          {
            id: 'c',
            label: 'Ignora completamente e segue para casa.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Você não violou os dados, mas um aviso rápido e educado à recepção ajudaria a proteger o outro cidadão na hora.',
            legalBasis: 'Cultura de Privacidade e Cidadania Digital.',
            glossaryTopicId: 'lgpd-sensiveis',
          },
        ],
      },
      {
        id: 'agr-cid-2',
        format: 'dialogue',
        locationLabel: 'Caruaru • Feira de Caruaru',
        speaker: 'Placa no corredor da Feira',
        speakerRole: 'Aviso Improvisado',
        narrative:
          'Passeando pela Feira de Caruaru, você vê um adesivo de QR Code colado por cima de um cartaz oficial prometendo "Wi-Fi Grátis da Prefeitura + Sorteio de PIX" ao fazer login com conta bancária ou Gov.br. O que você faz?',
        choices: [
          {
            id: 'a',
            label: 'Não escaneio o adesivo suspeito, evito usar Wi-Fi aberto para acessar banco ou Gov.br e prefiro minha rede móvel (4G/5G).',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Mandou bem! Adesivos colados sobre cartazes (golpe do QR Code adulterado) e redes Wi-Fi abertas são armadilhas frequentes para roubar credenciais.',
            legalBasis: 'Boas Práticas de Segurança Digital — CERT.br (Wi-Fi público e QR Codes).',
            glossaryTopicId: 'seg-wifi-qr',
          },
          {
            id: 'b',
            label: 'Conecto no Wi-Fi aberto, mas só entro no aplicativo do banco para conferir meu saldo rapidinho.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Perigo! Acessar banco ou contas sensíveis em Wi-Fi público desconhecido pode expor seus dados a redes falsas (Evil Twin).',
            legalBasis: 'Cartilha de Segurança para Internet — Nunca use serviços sensíveis em Wi-Fi desconhecido.',
            glossaryTopicId: 'seg-wifi-qr',
          },
          {
            id: 'c',
            label: 'Escaneio o QR Code para ver o endereço do site, e se parecer estranho fecho imediatamente.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Conferir a URL antes de abrir é bom hábito, mas quando o adesivo já parece adulterado com promessa de "sorteio de PIX", o mais seguro é nem escanear.',
            legalBasis: 'Prevenção a Golpes de QR Code e Engenharia Social.',
            glossaryTopicId: 'seg-wifi-qr',
          },
        ],
      },
      {
        id: 'agr-cid-3',
        format: 'dialogue',
        locationLabel: 'Caruaru • Aplicativo de Cadastro',
        speaker: 'Notificação no Celular',
        speakerRole: 'Direitos do Titular',
        narrative:
          'Você descobre que um cadastro antigo em um serviço tem seu endereço errado e continua enviando propagandas que você nunca autorizou. Segundo a LGPD, quais direitos você pode exercer?',
        choices: [
          {
            id: 'a',
            label: 'Posso solicitar a correção dos dados incompletos/incorretos, revogar o consentimento de marketing e pedir informações sobre o uso dos meus dados.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Exato! O Art. 18 da LGPD assegura ao titular acesso, correção, revogação do consentimento e eliminação de dados tratados com consentimento.',
            legalBasis: 'LGPD, Art. 18, III, VI e IX — Direitos do Titular de Dados Pessoais.',
            glossaryTopicId: 'lgpd-titular',
          },
          {
            id: 'b',
            label: 'Só posso trocar de número de celular, porque depois que o dado foi cadastrado não existe direito de correção.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Não precisa disso! A LGPD garante justamente que o cidadão tem controle sobre seus dados e pode exigir correção ou revogação.',
            legalBasis: 'LGPD, Art. 18 — Direitos do Titular.',
            glossaryTopicId: 'lgpd-titular',
          },
          {
            id: 'c',
            label: 'Posso apenas silenciar as notificações, mas não tenho direito de saber com quem os dados foram compartilhados.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Você tem sim! Além de corrigir e revogar, a LGPD garante o direito de saber com quais entidades públicas ou privadas seus dados foram compartilhados.',
            legalBasis: 'LGPD, Art. 18, VII — Informação sobre compartilhamento de dados.',
            glossaryTopicId: 'lgpd-titular',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. AGRESTE (CARUARU) — SERVIDOR PÚBLICO
  // =========================================================================
  {
    id: 'agreste-servidor-upa',
    title: 'Plantão Seguro na UPA do Agreste',
    subtitle: 'Dados sensíveis de saúde, prontuários no WhatsApp e contenção de incidentes.',
    regionId: 'agreste',
    role: 'servidor',
    locationName: 'UPA Estadual — Caruaru',
    sceneTheme: 'upa',
    estimatedMinutes: 3,
    competencies: [
      'Tratamento de Dados Sensíveis de Saúde',
      'Uso Seguro de Mensageiros no Serviço Público',
      'Resposta a Incidentes (SCGE-PE / DPO)',
    ],
    scenes: [
      {
        id: 'agr-srv-1',
        format: 'message',
        locationLabel: 'Caruaru • Grupo Informal de Plantão',
        narrative:
          'Durante o plantão na UPA, um colega envia esta mensagem num grupo de WhatsApp com 40 pessoas (incluindo antigos estagiários que já saíram da unidade). Como você reage?',
        message: {
          channel: 'whatsapp',
          senderName: 'Plantão UPA Agreste (40 participantes)',
          senderAddress: 'Grupo não oficial',
          timestamp: '10:15',
          body: 'Pessoal, foto da ficha da paciente Maria L. (CPF 098.xxx.xxx-12) com resultado positivo do exame. Alguém sabe em qual leito ela está?',
        },
        choices: [
          {
            id: 'a',
            label: 'Peço para apagar a mensagem imediatamente, oriento a usar apenas o sistema oficial de prontuário e comunico a chefia/Encarregado de Dados sobre o incidente.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Excelente conduta! Prontuários e diagnósticos são dados sensíveis de saúde; enviá-los em grupo informal com ex-colaboradores configura incidente de segurança.',
            legalBasis: 'LGPD, Art. 5º, II, Art. 11, Art. 46 e Art. 48; Decreto PE nº 49.265/2020.',
            glossaryTopicId: 'lgpd-sensiveis',
          },
          {
            id: 'b',
            label: 'Respondo no grupo apenas o número do leito para agilizar o atendimento e depois converso com ele.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Agilidade é importante na saúde, mas manter a foto do exame no grupo continua expondo dados sensíveis a pessoas não autorizadas.',
            legalBasis: 'LGPD, Art. 11 e Art. 46 — Confidencialidade de dados de saúde.',
            glossaryTopicId: 'lgpd-sensiveis',
          },
          {
            id: 'c',
            label: 'Encaminho a foto para outro grupo da enfermagem para encontrarem a paciente mais rápido.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Atenção! Reencaminhar a imagem multiplica o vazamento de dados sensíveis e agrava a responsabilidade do órgão.',
            legalBasis: 'LGPD, Art. 11 e Art. 48 — Proibição de compartilhamento irregular de dados sensíveis.',
            glossaryTopicId: 'lgpd-incidente',
          },
        ],
      },
      {
        id: 'agr-srv-2',
        format: 'dialogue',
        locationLabel: 'Caruaru • Recepção da UPA',
        speaker: 'Visitante no Balcão',
        speakerRole: 'Conhecido de Paciente',
        narrative:
          'Uma pessoa chega ao balcão dizendo ser "vizinho de um paciente" e pede o diagnóstico e a lista de remédios prescritos. O que você faz?',
        choices: [
          {
            id: 'a',
            label: 'Explico educadamente que informações clínicas são sigilosas e só podem ser repassadas ao próprio paciente, responsável legal ou pessoa formalmente autorizada.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Perfeito! Respeito humano combinado com sigilo médico e proteção de dados sensíveis.',
            legalBasis: 'LGPD, Art. 11; Sigilo Profissional em Saúde e Princípio da Segurança.',
            glossaryTopicId: 'lgpd-sensiveis',
          },
          {
            id: 'b',
            label: 'Passo apenas o diagnóstico por alto, sem entregar a folha impressa.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Mesmo verbalmente, revelar diagnóstico de um paciente a terceiros sem autorização viola o sigilo e a LGPD.',
            legalBasis: 'LGPD, Art. 5º, II e Art. 11 — Proteção abrange tratamento físico, digital e verbal.',
            glossaryTopicId: 'lgpd-sensiveis',
          },
          {
            id: 'c',
            label: 'Peço o CPF do vizinho e, se ele souber o nome completo do paciente, libero o prontuário.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Saber o nome completo não comprova autorização nem parentesco legal para acessar dados clínicos.',
            legalBasis: 'LGPD, Art. 11 e Art. 46 — Controle de acesso a dados sensíveis.',
            glossaryTopicId: 'lgpd-sensiveis',
          },
        ],
      },
      {
        id: 'agr-srv-3',
        format: 'dialogue',
        locationLabel: 'Caruaru • Sala Administrativa',
        speaker: 'Coordenação Administrativa',
        speakerRole: 'Gestão da Unidade',
        narrative:
          'Você percebe que enviou por engano uma planilha com CPF e telefone de 80 pacientes para o e-mail de um fornecedor externo. Qual deve ser sua primeira atitude?',
        choices: [
          {
            id: 'a',
            label: 'Comunicar imediatamente a chefia, a TI e o Encarregado de Dados (DPO) do órgão para contenção e avaliação de comunicação oficial, conforme a política de PE.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Decisão madura e correta! Transparência interna rápida reduz danos, permite solicitar exclusão formal ao destinatário e cumpre o Decreto PE nº 49.265/2020.',
            legalBasis: 'LGPD, Art. 48; Decreto Estadual de PE nº 49.265/2020 (gestão de incidentes junto à SCGE-PE/DPO).',
            glossaryTopicId: 'lgpd-incidente',
          },
          {
            id: 'b',
            label: 'Não contar para ninguém e torcer para o fornecedor não abrir o anexo.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Omitir um vazamento impede a contenção do risco e pode agravar sanções legais e prejuízos aos cidadãos.',
            legalBasis: 'LGPD, Art. 48 — Dever de comunicação de incidentes relevantes.',
            glossaryTopicId: 'lgpd-incidente',
          },
          {
            id: 'c',
            label: 'Mandar um e-mail pedindo para o fornecedor apagar, sem registrar o incidente no órgão.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Pedir exclusão ajuda, mas o Encarregado de Dados (DPO) precisa ser avisado para documentar o incidente e avaliar se houve risco relevante aos titulares.',
            legalBasis: 'LGPD, Art. 48 e Art. 41 (papel do Encarregado / DPO).',
            glossaryTopicId: 'lgpd-incidente',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 5. SERTÃO (PETROLINA) — CIDADÃO
  // =========================================================================
  {
    id: 'sertao-cidadao-transparencia',
    title: 'Cidadania Ativa no Sertão',
    subtitle: 'Portal da Transparência, denúncia protegida na Ouvidoria e dados escolares.',
    regionId: 'sertao',
    role: 'cidadao',
    locationName: 'Petrolina • Ouvidoria e Escola Estadual',
    sceneTheme: 'ouvidoria',
    estimatedMinutes: 3,
    competencies: [
      'Transparência Ativa × Passiva (LAI)',
      'Sigilo do Denunciante na Ouvidoria',
      'Proteção de Dados de Crianças (Art. 14 LGPD)',
    ],
    scenes: [
      {
        id: 'ser-cid-1',
        format: 'dialogue',
        locationLabel: 'Petrolina • Associação de Moradores',
        speaker: 'Liderança Comunitária',
        speakerRole: 'Bairro da Orla de Petrolina',
        narrative:
          'A comunidade quer acompanhar os gastos e o cronograma de uma estrada estadual no Sertão. Qual é o caminho mais rápido para verificar esses dados primeiro?',
        choices: [
          {
            id: 'a',
            label: 'Consultar primeiro o Portal da Transparência de Pernambuco (transparência ativa) e, se faltar algum detalhe, abrir pedido pela LAI/Ouvidoria (transparência passiva).',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Perfeito! Você dominou a diferença entre Transparência Ativa (dados já publicados pelo Estado) e Transparência Passiva (quando você pede uma informação específica).',
            legalBasis: 'LAI, Arts. 8º e 10; Lei Estadual de PE nº 14.804/2012.',
            glossaryTopicId: 'lai-transparencia',
          },
          {
            id: 'b',
            label: 'Só é possível obter esses números indo pessoalmente ao Recife.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Nada disso! Tanto o Portal da Transparência quanto a Ouvidoria/e-SIC de Pernambuco funcionam online para qualquer município do Sertão ao Litoral.',
            legalBasis: 'LAI, Art. 8º, § 2º e Art. 10, § 2º — Disponibilização de meios digitais de acesso.',
            glossaryTopicId: 'lai-transparencia',
          },
          {
            id: 'c',
            label: 'Abrir um pedido formal na LAI sem consultar o Portal, mesmo que o dado já esteja publicado.',
            quality: 'partial',
            xp: 20,
            consequence:
              'É seu direito pedir, mas checar o Portal da Transparência primeiro costuma trazer a resposta na mesma hora!',
            legalBasis: 'LAI, Art. 8º — Transparência Ativa.',
            glossaryTopicId: 'lai-transparencia',
          },
        ],
      },
      {
        id: 'ser-cid-2',
        format: 'dialogue',
        locationLabel: 'Petrolina • Canal da Ouvidoria',
        speaker: 'Morador do Sertão',
        speakerRole: 'Cidadão',
        narrative:
          'Um morador presenciou uma irregularidade em um serviço público local e quer denunciar na Ouvidoria, mas tem medo de que seu nome seja revelado ao setor denunciado. O que a lei garante?',
        choices: [
          {
            id: 'a',
            label: 'A lei garante a preservação da identidade do denunciante, proibindo que o setor investigado tenha acesso aos seus dados pessoais.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Exato! A proteção da identidade do denunciante é garantida por lei para encorajar o controle social seguro.',
            legalBasis: 'Lei nº 13.460/2017 (Código de Defesa do Usuário de Serviços Públicos) e LAI, Art. 31.',
            glossaryTopicId: 'ouvidoria-sigilo',
          },
          {
            id: 'b',
            label: 'A Ouvidoria sempre precisa informar o nome de quem denunciou para a denúncia valer.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Incorreto! A identidade do denunciante deve ser mantida sob sigilo e pseudonimizada antes de ir à área de apuração.',
            legalBasis: 'Lei nº 13.460/2017 e proteção ao denunciante.',
            glossaryTopicId: 'ouvidoria-sigilo',
          },
          {
            id: 'c',
            label: 'Só existe proteção se a denúncia for feita por carta anônima no correio.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Mesmo quando o cidadão se identifica na Ouvidoria para acompanhar o protocolo, seus dados pessoais ficam protegidos sob sigilo.',
            legalBasis: 'Lei nº 13.460/2017 e LAI, Art. 31.',
            glossaryTopicId: 'ouvidoria-sigilo',
          },
        ],
      },
      {
        id: 'ser-cid-3',
        format: 'dialogue',
        locationLabel: 'Petrolina • Reunião de Pais na Escola',
        speaker: 'Mãe de Estudante',
        speakerRole: 'Comunidade Escolar',
        narrative:
          'Na matrícula do seu filho de 10 anos, a escola pede autorização específica para publicar fotos das atividades pedagógicas nas redes sociais oficiais. Qual é o seu direito pela LGPD?',
        choices: [
          {
            id: 'a',
            label: 'Posso decidir livremente se autorizo ou não, sem que a recusa prejudique a matrícula ou a participação da criança nas aulas.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Correto! Para crianças (menores de 12 anos), o consentimento de pelo menos um dos pais/responsáveis deve ser específico, em destaque e nunca condicionar o direito à educação.',
            legalBasis: 'LGPD, Art. 14, § 1º — Tratamento de dados pessoais de crianças no seu melhor interesse.',
            glossaryTopicId: 'lgpd-criancas',
          },
          {
            id: 'b',
            label: 'Sou obrigado a autorizar o uso de imagem nas redes sociais para concluir a matrícula.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Não! O acesso à escola pública é direito fundamental e não pode ser condicionado à autorização de exposição de imagem em redes sociais.',
            legalBasis: 'LGPD, Art. 14, §§ 1º e 4º — Consentimento livre e melhor interesse da criança.',
            glossaryTopicId: 'lgpd-criancas',
          },
          {
            id: 'c',
            label: 'A escola não precisa de autorização nenhuma porque a atividade acontece dentro da sala.',
            quality: 'partial',
            xp: 20,
            consequence:
              'A escola pode tratar dados necessários para a matrícula e o ensino (política pública), mas divulgar fotos de crianças em redes sociais exige consentimento específico.',
            legalBasis: 'LGPD, Art. 14, § 1º.',
            glossaryTopicId: 'lgpd-criancas',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 6. SERTÃO (PETROLINA) — SERVIDOR PÚBLICO
  // =========================================================================
  {
    id: 'sertao-servidor-escola',
    title: 'Escola, GRE e Ouvidoria no Sertão',
    subtitle: 'Proteção de estudantes (Art. 14 LGPD), planilhas de matrícula e sigilo na Ouvidoria.',
    regionId: 'sertao',
    role: 'servidor',
    locationName: 'GRE / Escola Estadual — Petrolina',
    sceneTheme: 'escola',
    estimatedMinutes: 3,
    competencies: [
      'Dados de Crianças e Adolescentes (Art. 14 LGPD)',
      'Gestão Segura de Planilhas Escolares',
      'Encaminhamento Seguro de Denúncias',
    ],
    scenes: [
      {
        id: 'ser-srv-1',
        format: 'dialogue',
        locationLabel: 'Petrolina • Secretaria Escolar / GRE',
        speaker: 'Coordenação Pedagógica',
        speakerRole: 'Escola Estadual',
        narrative:
          'A escola realizou uma feira de ciências linda e quer postar fotos no Instagram oficial. Dois alunos de 11 anos não possuem termo de autorização de imagem assinado pelos responsáveis. Como proceder?',
        choices: [
          {
            id: 'a',
            label: 'Publicar apenas fotos em que esses dois estudantes não apareçam identificáveis, respeitando o Art. 14 da LGPD.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Excelente! Você valorizou o evento escolar protegendo rigorosamente o melhor interesse e a imagem das crianças sem autorização.',
            legalBasis: 'LGPD, Art. 14, § 1º — Consentimento específico de ao menos um dos pais ou responsável legal.',
            glossaryTopicId: 'lgpd-criancas',
          },
          {
            id: 'b',
            label: 'Postar assim mesmo porque o evento foi aberto ao público e depois apagar se alguém reclamar.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Risco sério! Uma vez na internet, a imagem de uma criança pode ser copiada rapidamente. O consentimento precisa ser prévio.',
            legalBasis: 'LGPD, Art. 14 — Proteção reforçada a crianças e adolescentes.',
            glossaryTopicId: 'lgpd-criancas',
          },
          {
            id: 'c',
            label: 'Postar marcando apenas o primeiro nome dos alunos para não expor o sobrenome.',
            quality: 'partial',
            xp: 20,
            consequence:
              'O rosto da criança na fotografia já permite identificá-la, exigindo autorização prévia dos responsáveis.',
            legalBasis: 'LGPD, Art. 5º, I e Art. 14 — Imagem fotográfica é dado pessoal.',
            glossaryTopicId: 'lgpd-criancas',
          },
        ],
      },
      {
        id: 'ser-srv-2',
        format: 'document',
        locationLabel: 'Petrolina • Mural de Matrículas',
        narrative:
          'A secretaria da escola preparou a lista de turmas para fixar no mural de entrada (acesso livre na calçada). Observe o rascunho abaixo e decida o que ajustar:',
        document: {
          header: 'LISTA DE ALUNOS MATRICULADOS — 6º ANO A',
          protocol: 'GRE-SERTAO-2026',
          requester: 'Divulgação em mural externo',
          subject: 'Relação de estudantes e contatos',
          excerpt:
            '1. Ana Clara S. — CPF: 111.222.333-44 — Tel. Mãe: (87) 99911-2233 — Alergia: Lactose\n2. Pedro Lucas M. — CPF: 555.666.777-88 — Tel. Pai: (87) 98822-4455 — TDAH (laudo)',
        },
        choices: [
          {
            id: 'a',
            label: 'Remover CPF, telefones e informações de saúde/laudo; divulgar no mural apenas o estritamente necessário (ex.: nome/matrícula) e manter dados de saúde restritos à equipe pedagógica.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Impecável! Expor CPF, telefone e condição de saúde de crianças num mural público combina violação de dados sensíveis e de menores.',
            legalBasis: 'LGPD, Art. 6º, III (Necessidade), Art. 11 (Dados Sensíveis) e Art. 14 (Crianças e Adolescentes).',
            glossaryTopicId: 'lgpd-criancas',
          },
          {
            id: 'b',
            label: 'Tirar apenas o CPF e deixar os telefones e observações médicas para facilitar avisos.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Perigoso! Condições de saúde/laudos são dados pessoais sensíveis e telefones dos pais podem ser usados em golpes.',
            legalBasis: 'LGPD, Art. 11 e Art. 14.',
            glossaryTopicId: 'lgpd-sensiveis',
          },
          {
            id: 'c',
            label: 'Colocar a lista inteira apenas no grupo de WhatsApp dos pais em vez do mural.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Ainda assim, outros pais não devem ter acesso ao CPF nem a laudos médicos de crianças que não são seus filhos.',
            legalBasis: 'LGPD, Art. 6º, III e Art. 11.',
            glossaryTopicId: 'lgpd-criancas',
          },
        ],
      },
      {
        id: 'ser-srv-3',
        format: 'document',
        locationLabel: 'Petrolina • Ponto Focal de Ouvidoria',
        narrative:
          'Você atua como ponto focal de Ouvidoria na GRE e recebeu uma denúncia identificada sobre desvio de merenda. Precisa encaminhar o relato para a comissão de apuração. O que você faz?',
        document: {
          header: 'MANIFESTAÇÃO DE OUVIDORIA — DENÚNCIA',
          protocol: 'OUV-PE-2026-8821',
          requester: 'Denunciante: Maria das Graças — Tel: (87) 99123-0000',
          subject: 'Relato de irregularidade no estoque de merenda escolar',
          excerpt:
            'Relato: Na última terça-feira foram retiradas caixas de alimentos sem registro na guia de controle...',
        },
        choices: [
          {
            id: 'a',
            label: 'Encaminho apenas o teor do relato e as evidências, ocultando integralmente o nome, telefone e quaisquer dados que identifiquem a denunciante.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Conduta exemplar! A preservação da identidade do denunciante é obrigação legal do agente público que trata manifestações de Ouvidoria.',
            legalBasis: 'Lei nº 13.460/2017; LAI, Art. 31; proteção contra retaliação ao denunciante.',
            glossaryTopicId: 'ouvidoria-sigilo',
          },
          {
            id: 'b',
            label: 'Encaminho o nome da denunciante para a direção da escola "ouvir os dois lados".',
            quality: 'risky',
            xp: 5,
            consequence:
              'Violação grave! Revelar a identidade do denunciante ao setor denunciado expõe o cidadão a retaliações e infringe a Lei nº 13.460/2017.',
            legalBasis: 'Lei nº 13.460/2017 e LAI, Art. 31.',
            glossaryTopicId: 'ouvidoria-sigilo',
          },
          {
            id: 'c',
            label: 'Apago o telefone, mas deixo o nome completo da denunciante no cabeçalho.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Deixar o nome completo já quebra o sigilo de identidade. Todos os elementos identificadores precisam ser protegidos.',
            legalBasis: 'Lei nº 13.460/2017 — Pseudonimização do relato.',
            glossaryTopicId: 'ouvidoria-sigilo',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 7. LABORATÓRIO ESTADUAL — CIDADÃO (DETECTOR DE GOLPES)
  // =========================================================================
  {
    id: 'estadual-cidadao-golpes',
    title: 'Laboratório: Detector de Golpes',
    subtitle: 'Analise mensagens reais simuladas de WhatsApp e e-mail e identifique armadilhas.',
    regionId: 'estadual',
    role: 'cidadao',
    locationName: 'Laboratório Digital — Todo Pernambuco',
    sceneTheme: 'golpe-lab',
    estimatedMinutes: 3,
    competencies: [
      'Verificação de Domínios Oficiais (.pe.gov.br)',
      'Prevenção a Golpes de Engenharia Social',
      'Proteção de Senhas e 2FA',
    ],
    scenes: [
      {
        id: 'lab-golpe-1',
        format: 'message',
        locationLabel: 'Laboratório • Análise de E-mail',
        narrative: 'Inspecione o remetente, o assunto e o link deste e-mail. É legítimo ou golpe?',
        message: {
          channel: 'email',
          senderName: 'DETRAN-PE Multas',
          senderAddress: 'aviso@detran-pe-cnh-suspensa.org',
          timestamp: '08:12',
          subject: 'Último aviso: Sua CNH será suspensa hoje — Pague via PIX com 70% de desconto',
          body: 'Evite a perda da sua habilitação pagando a taxa única agora via PIX no botão abaixo.',
          linkPreview: 'https://detran-pe-cnh-suspensa.org/pix-agora',
        },
        choices: [
          {
            id: 'a',
            label: 'Golpe (Phishing)! Órgãos de Pernambuco usam ".pe.gov.br", não oferecem "70% de desconto urgente no PIX" nem suspendem CNH por e-mail genérico.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Olho clínico! Três alertas vermelhos juntos: domínio falso (.org), urgência extrema e oferta irreal de desconto via PIX.',
            legalBasis: 'Boas Práticas de Segurança — Verificação de domínios oficiais (.gov.br / .pe.gov.br).',
            glossaryTopicId: 'seg-phishing',
          },
          {
            id: 'b',
            label: 'Parece suspeito, mas vou responder o e-mail perguntando minha placa para confirmar.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Responder confirma que seu e-mail está ativo e abre espaço para o golpista aplicar engenharia social. Consulte sempre direto no site oficial do DETRAN-PE.',
            legalBasis: 'Prevenção à Engenharia Social.',
            glossaryTopicId: 'seg-phishing',
          },
          {
            id: 'c',
            label: 'Legítimo! Melhor aproveitar o desconto de 70% antes que a CNH seja suspensa.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Armadilha clássica! Esse tipo de página falsa gera boletos ou chaves PIX diretamente para contas de golpistas.',
            legalBasis: 'Cartilha CERT.br — Golpes Financeiros e Phishing.',
            glossaryTopicId: 'seg-phishing',
          },
        ],
      },
      {
        id: 'lab-golpe-2',
        format: 'message',
        locationLabel: 'Laboratório • Análise de WhatsApp',
        narrative: 'Você recebeu esta mensagem de um número desconhecido com a foto de um familiar seu:',
        message: {
          channel: 'whatsapp',
          senderName: 'Número Novo (foto do seu primo)',
          senderAddress: '+55 81 98111-7722',
          timestamp: '19:40',
          body: 'Oi! Troquei de número hoje, salva aí. Tô no meio de um pagamento urgente e meu limite do app bloqueou. Faz um PIX de R$ 650 pra conta do meu amigo e amanhã cedo eu te devolvo!',
        },
        choices: [
          {
            id: 'a',
            label: 'Desconfio na hora: ligo por voz/vídeo para o número antigo do meu primo para confirmar antes de transferir qualquer valor.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Perfeito! O golpe do "número novo com foto roubada" é um dos mais comuns. Uma ligação rápida fora daquela conversa desmascara a fraude em segundos.',
            legalBasis: 'Boas Práticas de Segurança — Verificação por canal independente (Out-of-Band).',
            glossaryTopicId: 'seg-phishing',
          },
          {
            id: 'b',
            label: 'Pergunto por texto mesmo no WhatsApp qual é o nome da nossa avó.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Perguntas simples podem ser descobertas em redes sociais abertas. Ligar por voz ou vídeo é muito mais confiável.',
            legalBasis: 'Prevenção à Engenharia Social.',
            glossaryTopicId: 'seg-phishing',
          },
          {
            id: 'c',
            label: 'Faço o PIX logo para ajudar a família na emergência.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Atenção! O pedido para transferir para conta de terceiro ("conta do meu amigo") com urgência é o sinal clássico do golpe do falso parente.',
            legalBasis: 'Cartilha CERT.br — Engenharia Social em Mensageiros.',
            glossaryTopicId: 'seg-phishing',
          },
        ],
      },
      {
        id: 'lab-golpe-3',
        format: 'message',
        locationLabel: 'Laboratório • Mensagem Oficial Legítima',
        narrative: 'Nem toda mensagem é golpe — saber diferenciar também faz parte da segurança! Analise este e-mail após você mesmo abrir um protocolo na Ouvidoria:',
        message: {
          channel: 'email',
          senderName: 'Ouvidoria Geral do Estado de Pernambuco',
          senderAddress: 'nao-responda@ouvidoria.pe.gov.br',
          timestamp: '11:05',
          subject: 'Protocolo OUV-2026-1092 registrado com sucesso',
          body: 'Sua manifestação foi registrada. Acompanhe o andamento digitando seu número de protocolo diretamente no portal oficial da Ouvidoria de Pernambuco. Nunca enviamos links pedindo sua senha ou pagamentos.',
        },
        choices: [
          {
            id: 'a',
            label: 'Comunicação segura e legítima: domínio oficial ".pe.gov.br", corresponde a uma ação que eu iniciei, não pede senha nem pagamento.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Excelente discernimento! Remetente oficial (.pe.gov.br), contexto esperado, sem urgência artificial e sem pedido de dados sensíveis ou links suspeitos.',
            legalBasis: 'Boas Práticas de Verificação de Autenticidade em Serviços Públicos Digitais.',
            glossaryTopicId: 'pe-orgaos',
          },
          {
            id: 'b',
            label: 'Com certeza é golpe porque nenhum órgão público manda confirmação de protocolo por e-mail.',
            quality: 'partial',
            xp: 20,
            consequence:
              'Na verdade, confirmações informativas sem pedido de senha e vindas de ".pe.gov.br" são normais quando você mesmo registrou um protocolo.',
            legalBasis: 'Comunicação Oficial em Serviços Públicos Digitais.',
            glossaryTopicId: 'pe-orgaos',
          },
          {
            id: 'c',
            label: 'É seguro, então vou responder esse e-mail enviando foto do meu RG e CPF para agilizar.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Nunca envie documentos por e-mail sem solicitação oficial no portal seguro — além disso, o endereço é "nao-responda".',
            legalBasis: 'LGPD, Art. 6º, III — Minimização e envio seguro de documentos.',
            glossaryTopicId: 'lgpd-minimizacao',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 8. LABORATÓRIO ESTADUAL — SERVIDOR (TRIAGEM LAI × LGPD)
  // =========================================================================
  {
    id: 'estadual-servidor-lai-lab',
    title: 'Laboratório: Triagem LAI × LGPD',
    subtitle: 'Decida quando publicar integralmente, aplicar tarjamento ou negar com base legal.',
    regionId: 'estadual',
    role: 'servidor',
    locationName: 'Sala de Transparência — Governo de PE',
    sceneTheme: 'lai-lab',
    estimatedMinutes: 3,
    competencies: [
      'Distinção entre Tarjamento (LAI) e Anonimização (LGPD)',
      'Publicidade de Gastos e Remuneração Pública',
      'Proteção de Dados Pessoais Sensíveis na LAI',
    ],
    scenes: [
      {
        id: 'lab-lai-1',
        format: 'document',
        locationLabel: 'Triagem 1/3 • Folha de Pagamento',
        narrative: 'Um jornalista solicita via LAI a remuneração bruta, cargo e lotação de servidores efetivos de uma Secretaria Estadual. Qual decisão aplicar?',
        document: {
          header: 'PEDIDO DE ACESSO À INFORMAÇÃO',
          protocol: 'PE-LAI-2026-1001',
          requester: 'Imprensa Local',
          subject: 'Remuneração bruta, cargo e órgão de lotação (mês de referência)',
          excerpt:
            'Solicito tabela com nome, cargo, lotação e remuneração bruta dos servidores da pasta. Não solicito CPF, endereço nem descontos pessoais (como pensão alimentícia).',
        },
        choices: [
          {
            id: 'a',
            label: 'Publicar integralmente (ou indicar o link direto no Portal da Transparência): remuneração bruta, cargo e lotação de agentes públicos são informações públicas.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Correto! O STF e a LAI consolidam que remuneração bruta, cargo e nome de servidores são públicos por interesse coletivo (excluindo descontos pessoais íntimos e CPF completo).',
            legalBasis: 'LAI, Art. 7º e Art. 8º; Lei Estadual de PE nº 14.804/2012 (Transparência Ativa).',
            glossaryTopicId: 'lai-transparencia',
          },
          {
            id: 'b',
            label: 'Negar o pedido inteiro citando a LGPD, pois envolve o nome dos servidores.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Incorreto! A LGPD convive harmonicamente com a LAI: dados de remuneração pública de agentes estatais atendem ao interesse público e à transparência.',
            legalBasis: 'LAI, Art. 3º, I e LGPD, Art. 23 (tratamento pelo Poder Público para finalidade pública).',
            glossaryTopicId: 'lai-transparencia',
          },
          {
            id: 'c',
            label: 'Entregar também os descontos de empréstimo consignado e pensão alimentícia para ser "mais transparente".',
            quality: 'partial',
            xp: 20,
            consequence:
              'Excesso! Descontos de caráter personalíssimo (pensão, consignado, plano de saúde) pertencem à intimidade do servidor e não devem ser expostos.',
            legalBasis: 'LAI, Art. 31 — Proteção da intimidade e vida privada.',
            glossaryTopicId: 'lai-tarjamento',
          },
        ],
      },
      {
        id: 'lab-lai-2',
        format: 'document',
        locationLabel: 'Triagem 2/3 • Relatório Estatístico de Saúde',
        narrative: 'Uma universidade de Pernambuco pede dados estatísticos de atendimentos por município nas UPAs para pesquisa acadêmica. Como liberar esses dados?',
        document: {
          header: 'SOLICITAÇÃO DE DADOS PARA PESQUISA',
          protocol: 'PE-LAI-2026-1044',
          requester: 'Núcleo de Pesquisa em Saúde Pública (UFPE/UPE)',
          subject: 'Total de atendimentos por faixa etária e município em 2025',
          excerpt:
            'Base interna atual contém: Nome do paciente, CPF, Cartão SUS, Diagnóstico detalhado, Idade e Município.',
        },
        choices: [
          {
            id: 'a',
            label: 'Fornecer base agregada/anonimizada (apenas totais por município e faixa etária), removendo de forma irreversível qualquer dado que identifique os pacientes.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Brilhante! Aqui se aplica a anonimização real (Art. 12 da LGPD): a pesquisa pública recebe os dados estatísticos de que precisa sem expor nenhum paciente.',
            legalBasis: 'LGPD, Art. 5º, XI, Art. 7º, IV e Art. 12 (dados anonimizados para estudos/pesquisas).',
            glossaryTopicId: 'lai-tarjamento',
          },
          {
            id: 'b',
            label: 'Enviar a planilha completa com CPF e nome pedindo que a universidade mantenha sigilo.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Violação grave! A pesquisa não precisa identificar pacientes; entregar dados sensíveis de saúde sem necessidade viola a LGPD.',
            legalBasis: 'LGPD, Art. 6º, III e Art. 11.',
            glossaryTopicId: 'lgpd-sensiveis',
          },
          {
            id: 'c',
            label: 'Negar o pedido porque a base interna tem dados pessoais e não vale o trabalho de agregar.',
            quality: 'partial',
            xp: 20,
            consequence:
              'A LAI e a LGPD incentivam o compartilhamento de dados estatísticos anonimizados para pesquisa e políticas públicas.',
            legalBasis: 'LAI, Art. 7º e LGPD, Art. 12.',
            glossaryTopicId: 'lai-tarjamento',
          },
        ],
      },
      {
        id: 'lab-lai-3',
        format: 'document',
        locationLabel: 'Triagem 3/3 • Prontuário de Terceiro',
        narrative: 'Um cidadão solicita via LAI cópia do prontuário médico de atendimento de um vizinho em hospital estadual, sem procuração nem autorização judicial. Qual é a decisão correta?',
        document: {
          header: 'PEDIDO DE ACESSO À INFORMAÇÃO',
          protocol: 'PE-LAI-2026-1099',
          requester: 'Cidadão (sem procuração)',
          subject: 'Cópia do prontuário de internação do Sr. Roberto A.',
          excerpt:
            'Motivo informado: Quero verificar se ele realmente esteve internado no hospital estadual semana passada.',
        },
        choices: [
          {
            id: 'a',
            label: 'Negar com justificativa legal expressa: prontuário médico é informação pessoal relativa à intimidade (LAI Art. 31) e dado sensível de saúde (LGPD Art. 11), restrito ao titular ou representante legal.',
            quality: 'ideal',
            xp: 40,
            consequence:
              'Decisão exata! Quando o documento inteiro diz respeito à intimidade/saúde de terceiro sem consentimento nem previsão legal, a negativa fundamentada é obrigatória.',
            legalBasis: 'LAI, Art. 31, § 1º (acesso restrito a agentes autorizados e à pessoa a que se referirem) e LGPD, Art. 11.',
            glossaryTopicId: 'lgpd-sensiveis',
          },
          {
            id: 'b',
            label: 'Confirmar apenas as datas de internação por e-mail para não ser indelicado.',
            quality: 'risky',
            xp: 5,
            consequence:
              'Mesmo confirmar se alguém esteve internado já revela um dado sensível de saúde a terceiro não autorizado.',
            legalBasis: 'LAI, Art. 31 e LGPD, Art. 11.',
            glossaryTopicId: 'lgpd-sensiveis',
          },
          {
            id: 'c',
            label: 'Negar sem explicar o motivo nem informar o direito de recurso.',
            quality: 'partial',
            xp: 20,
            consequence:
              'A negativa está correta no mérito, mas toda negativa na LAI exige justificativa legal clara e indicação da possibilidade de recurso (Art. 15).',
            legalBasis: 'LAI, Art. 11, § 4º e Art. 15.',
            glossaryTopicId: 'lai-prazos',
          },
        ],
      },
    ],
  },
];

export const MISSIONS: Mission[] = [
  ...FLAGSHIP_MISSIONS,
  ...GENERATED_CIDADAO_MISSIONS,
  ...GENERATED_SERVIDOR_MISSIONS,
];
