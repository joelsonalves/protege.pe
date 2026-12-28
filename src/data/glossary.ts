import { GlossaryEntry } from '../types/game';

/**
 * Glossário completo de A–Z em Linguagem Simples (38 verbetes).
 * Mantém todos os IDs originais para compatibilidade com os links profundos das 56 missões.
 */
export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  // ================= LGPD =================
  {
    id: 'lgpd-dado-pessoal',
    term: 'Dado Pessoal',
    category: 'LGPD',
    shortDefinition:
      'Qualquer informação que identifique ou possa identificar uma pessoa natural — como nome, CPF, RG, endereço, telefone, e-mail, foto ou placa de carro.',
    practicalTip:
      'O CPF não é "dado sensível" pela LGPD, mas é um dos principais identificadores diretos: só informe quando houver motivo claro.',
    legalReference: 'LGPD (Lei nº 13.709/2018), Art. 5º, I',
  },
  {
    id: 'lgpd-sensiveis',
    term: 'Dado Pessoal Sensível (Saúde, Biometria, etc.)',
    category: 'LGPD',
    shortDefinition:
      'Informação que exige proteção reforçada por poder gerar discriminação: saúde, biometria, genética, origem racial/étnica, religião, opinião política, filiação sindical ou vida sexual.',
    practicalTip:
      'Resultados de exames, prontuários e laudos médicos na UPA ou escola nunca devem ser enviados em grupos informais nem deixados visíveis no balcão.',
    legalReference: 'LGPD — Art. 5º, II e Art. 11',
  },
  {
    id: 'lgpd-minimizacao',
    term: 'Coleta Mínima (Princípio da Necessidade)',
    category: 'LGPD',
    shortDefinition:
      'Órgãos públicos e empresas só devem pedir os dados pessoais estritamente necessários para prestar o serviço.',
    practicalTip:
      'Antes de informar CPF, renda ou telefone, pergunte: "Para que esse dado será usado?". No setor público, evite formulários que coletam informações extras sem motivo.',
    legalReference: 'LGPD — Art. 6º, III',
  },
  {
    id: 'lgpd-titular',
    term: 'Titular de Dados e Seus Direitos',
    category: 'LGPD',
    shortDefinition:
      '"Titular" é a pessoa física a quem os dados pertencem. Você tem direito a confirmar, acessar, corrigir, pedir cópia eletrônica (quando aplicável) e solicitar a eliminação de dados tratados de forma inadequada.',
    practicalTip:
      'Em Pernambuco, você pode exercer seus direitos perante órgãos estaduais pela Ouvidoria ou pelo Encarregado de Dados (DPO) de cada secretaria.',
    legalReference: 'LGPD — Art. 5º, V, Art. 18 e Art. 19; Decreto Estadual de PE nº 49.265/2020',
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
    id: 'lgpd-controlador',
    term: 'Controlador de Dados',
    category: 'LGPD',
    shortDefinition:
      'É o órgão público ou empresa que decide por que e como os dados pessoais serão usados (por exemplo, uma Secretaria Estadual em relação aos cadastros dos seus serviços).',
    practicalTip:
      'Mesmo quando contrata uma empresa terceirizada de tecnologia, o órgão público continua responsável como controlador perante os cidadãos.',
    legalReference: 'LGPD — Art. 5º, VI, Art. 39 e Art. 42',
  },
  {
    id: 'lgpd-operador',
    term: 'Operador de Dados',
    category: 'LGPD',
    shortDefinition:
      'É a empresa ou pessoa contratada que trata dados pessoais em nome do controlador, seguindo estritamente as regras e a finalidade definidas em contrato.',
    practicalTip:
      'Contratos públicos com empresas de software ou atendimento devem incluir cláusulas de LGPD proibindo uso comercial dos dados e exigindo devolução/eliminação ao final.',
    legalReference: 'LGPD — Art. 5º, VII e Art. 39',
  },
  {
    id: 'lgpd-dpo',
    term: 'DPO / Encarregado pelo Tratamento de Dados',
    category: 'LGPD',
    shortDefinition:
      'Profissional indicado pelo órgão público ou empresa para ser o canal de contato entre a instituição, os cidadãos titulares e a ANPD, além de orientar a equipe sobre boas práticas.',
    practicalTip:
      'No Poder Executivo de Pernambuco, cada órgão possui Encarregado articulado em rede com a SCGE-PE, com contato divulgado no site oficial.',
    legalReference: 'LGPD — Art. 5º, VIII e Art. 41; Decreto PE nº 49.265/2020',
  },
  {
    id: 'lgpd-anonimizacao',
    term: 'Anonimização',
    category: 'LGPD',
    shortDefinition:
      'Processo técnico que usa meios razoáveis disponíveis no momento do tratamento para que o dado perca a possibilidade de associação, direta ou indireta, a uma pessoa específica (como somar totais estatísticos por município).',
    practicalTip:
      'Apenas apagar o nome e deixar o CPF não é anonimização! Dados verdadeiramente anonimizados não permitem reidentificação com esforços razoáveis.',
    legalReference: 'LGPD — Art. 5º, XI e Art. 12',
  },
  {
    id: 'lgpd-pseudonimizacao',
    term: 'Pseudonimização',
    category: 'LGPD',
    shortDefinition:
      'Técnica que substitui identificadores diretos (como nome e CPF) por um código, guardando a chave de ligação separada e protegida. Continua sendo dado pessoal, mas reduz riscos.',
    practicalTip:
      'Muito útil em pesquisas em saúde pública e no encaminhamento de relatos internos para evitar expor a identidade de pessoas sem necessidade.',
    legalReference: 'LGPD — Art. 13, § 4º',
  },
  {
    id: 'lgpd-ripd',
    term: 'RIPD (Relatório de Impacto à Proteção de Dados)',
    category: 'LGPD',
    shortDefinition:
      'Documento que descreve processos com dados pessoais que possam gerar riscos aos direitos das pessoas (ex.: uso de biometria em larga escala) e as medidas adotadas para reduzi-los.',
    practicalTip:
      'Deve ser elaborado desde o planejamento de novos sistemas ou aplicativos estaduais, com apoio do DPO.',
    legalReference: 'LGPD — Art. 5º, XVII, Art. 32 e Art. 38',
  },
  {
    id: 'lgpd-cookies',
    term: 'Cookies de Navegação',
    category: 'LGPD',
    shortDefinition:
      'Pequenos arquivos salvos no navegador quando você visita um site. Alguns são essenciais para a página funcionar; outros servem para rastrear seus hábitos e mostrar anúncios.',
    practicalTip:
      'Ao ver um banner de cookies, você pode abrir as preferências e manter ativos apenas os cookies essenciais, recusando os de publicidade.',
    legalReference: 'LGPD — Art. 6º, III e Art. 7º, I; Guia de Cookies da ANPD',
  },
  {
    id: 'lgpd-incidente',
    term: 'Incidente de Segurança e Vazamento de Dados',
    category: 'LGPD',
    shortDefinition:
      'Qualquer evento que comprometa o sigilo, a integridade, a disponibilidade ou a autenticidade de dados pessoais — como enviar planilha errada, ter notebook furtado ou sofrer ataque ransomware.',
    practicalTip:
      'Servidores de PE devem avisar imediatamente a chefia, a TI e o Encarregado de Dados (DPO) do órgão para conter o problema com rapidez.',
    legalReference: 'LGPD — Art. 48; Resolução CD/ANPD nº 15/2024; Decreto PE nº 49.265/2020',
  },

  // ================= LAI & OUVIDORIA =================
  {
    id: 'lai-prazos',
    term: 'Prazos da LAI (20 + 10 dias) e Recurso',
    category: 'LAI',
    shortDefinition:
      'Se o órgão público não puder entregar a informação na hora, tem até 20 dias corridos para responder, prorrogáveis por mais 10 dias mediante justificativa expressa e ciência ao solicitante.',
    practicalTip:
      'Você não precisa explicar o motivo do pedido e a busca/fornecimento da informação é gratuita (podendo haver cobrança apenas do custo de cópias físicas, se solicitadas, com isenção para quem não puder pagar). Se a resposta for negada ou incompleta, você tem até 10 dias para apresentar recurso no próprio sistema.',
    legalReference: 'LAI (Lei nº 12.527/2011), Arts. 10, 11, 12 e 15; Lei PE nº 14.804/2012',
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
      'Transparência Ativa é quando o governo publica dados por iniciativa própria (como no Portal da Transparência de PE). Transparência Passiva é quando o cidadão pede uma informação específica.',
    practicalTip:
      'Antes de abrir um pedido formal, vale consultar o Portal da Transparência de Pernambuco — gastos públicos, obras, contratos e convênios costumam estar disponíveis para consulta aberta.',
    legalReference: 'LAI — Arts. 8º e 10; Lei Estadual de PE nº 14.804/2012',
  },
  {
    id: 'lai-dados-abertos',
    term: 'Dados Abertos',
    category: 'LAI',
    shortDefinition:
      'Informações públicas divulgadas em formatos digitais estruturados e legíveis por máquina (como CSV ou JSON), que qualquer pessoa pode baixar, analisar e reutilizar gratuitamente.',
    practicalTip:
      'Estudantes, jornalistas e cidadãos podem baixar planilhas de despesas no Portal da Transparência de PE sem precisar de cadastro especial.',
    legalReference: 'LAI — Art. 8º, § 3º, II e III',
  },
  {
    id: 'lai-esic',
    term: 'e-SIC (Serviço de Informação ao Cidadão)',
    category: 'LAI',
    shortDefinition:
      'Canal eletrônico oficial onde qualquer pessoa registra pedidos de acesso à informação pública, acompanha prazos por protocolo e entra com recursos gratuitamente.',
    practicalTip:
      'Em Pernambuco, o acesso ao e-SIC funciona integrado à Ouvidoria-Geral do Estado (ouvidoria.pe.gov.br).',
    legalReference: 'LAI — Art. 9º; Lei PE nº 14.804/2012',
  },
  {
    id: 'ouvidoria-sigilo',
    term: 'Ouvidoria e Sigilo do Denunciante',
    category: 'LAI',
    shortDefinition:
      'A Ouvidoria recebe denúncias, reclamações, sugestões e elogios sobre serviços públicos. Quem faz uma denúncia tem direito legal à proteção de sua identidade contra retaliações.',
    practicalTip:
      'Servidores que encaminham denúncias para apuração devem remover nome, CPF, telefone e e-mail do denunciante antes de repassar o relato ao setor apurado.',
    legalReference: 'Lei nº 13.460/2017, Art. 10, § 7º; LAI — Art. 31; Decreto Federal nº 10.153/2019 (referência)',
  },

  // ================= ECA DIGITAL =================
  {
    id: 'eca-digital',
    term: 'ECA Digital (Lei nº 15.211/2025)',
    category: 'ECA Digital',
    shortDefinition:
      'Estatuto Digital da Criança e do Adolescente (em vigor desde 17/03/2026). Vale para redes sociais, apps, jogos e portais direcionados ou de acesso provável por menores de 18 anos, exigindo verificação confiável de idade, privacidade máxima por padrão e supervisão parental.',
    practicalTip:
      'Proíbe caixas de recompensa por sorte (loot boxes) em jogos para menores, veda publicidade por perfilamento comercial de crianças e adolescentes e monetização de adultização, com fiscalização da ANPD.',
    legalReference: 'Lei Federal nº 15.211/2025 (ECA Digital) e ECA (Lei nº 8.069/1990)',
  },
  {
    id: 'eca-verificacao-idade',
    term: 'Verificação de Idade (Fim da Autodeclaração)',
    category: 'ECA Digital',
    shortDefinition:
      'Obrigação trazida pelo ECA Digital para que plataformas e lojas de apps usem mecanismos confiáveis para conferir a idade do usuário, não bastando apenas digitar uma data de nascimento qualquer.',
    practicalTip:
      'Evite emprestar contas de adulto para crianças ou adolescentes: isso desliga todas as camadas de proteção infantil previstas em lei.',
    legalReference: 'ECA Digital (Lei nº 15.211/2025)',
  },
  {
    id: 'eca-supervisao-parental',
    term: 'Supervisão Parental e Contas Vinculadas',
    category: 'ECA Digital',
    shortDefinition:
      'Ferramentas obrigatórias e fáceis de usar que permitem a pais e responsáveis acompanhar o uso digital, limitar tempo de tela, gerenciar contatos e vincular contas em redes sociais de menores de 16 anos.',
    practicalTip:
      'Ative o controle parental nos aparelhos da família e combine regras claras de uso em casa: a proteção é dever conjunto da família, do Estado e das plataformas.',
    legalReference: 'ECA Digital (Lei nº 15.211/2025) e CF/88, Art. 227',
  },
  {
    id: 'eca-privacidade-padrao',
    term: 'Privacidade por Padrão (Privacy by Default)',
    category: 'ECA Digital',
    shortDefinition:
      'Regra de que contas e serviços usados por menores de 18 anos já devem nascer configurados no nível máximo de proteção: perfil fechado, localização oculta e bloqueio a estranhos.',
    practicalTip:
      'A segurança não pode ficar escondida em menus difíceis — confira se o perfil do seu filho já está fechado e sem GPS nas fotos.',
    legalReference: 'ECA Digital (Lei nº 15.211/2025) e LGPD, Art. 46, § 2º',
  },
  {
    id: 'eca-loot-box',
    term: 'Loot Box (Caixa de Recompensa por Sorte)',
    category: 'ECA Digital',
    shortDefinition:
      'Item pago dentro de jogos eletrônicos que entrega prêmios aleatórios baseados em sorte, de forma parecida com jogos de azar.',
    practicalTip:
      'O ECA Digital proíbe a oferta de loot boxes em jogos voltados ou de acesso provável por crianças e adolescentes, em celulares, consoles ou computadores.',
    legalReference: 'ECA Digital (Lei nº 15.211/2025), Art. 20',
  },
  {
    id: 'eca-perfilamento',
    term: 'Perfilamento Comercial (Profiling) e Adultização',
    category: 'ECA Digital',
    shortDefinition:
      'Rastreamento do comportamento, emoções e histórico online para direcionar anúncios personalizados. O ECA Digital proíbe essa prática contra menores de 18 anos e veda monetizar conteúdos de erotização precoce ("adultização").',
    practicalTip:
      'Escolas e famílias devem evitar plataformas gratuitas que exibem anúncios comportamentais direcionados a estudantes.',
    legalReference: 'ECA Digital (Lei nº 15.211/2025)',
  },

  // ================= SEGURANÇA DIGITAL =================
  {
    id: 'seg-phishing',
    term: 'Phishing e Engenharia Social',
    category: 'Segurança',
    shortDefinition:
      'Golpes que usam mensagens falsas (WhatsApp, SMS ou e-mail) fingindo ser um órgão público, banco, parente ou chefia para criar pressa e roubar senhas, códigos ou dinheiro.',
    practicalTip:
      'Desconfie de links fora de ".pe.gov.br" / ".gov.br", promessas de desconto urgente no PIX e pedidos de código de 6 dígitos do SMS.',
    legalReference: 'Cartilha de Segurança para Internet — CERT.br',
  },
  {
    id: 'seg-vishing',
    term: 'Vishing (Golpe por Ligação ou Voz Clonada)',
    category: 'Segurança',
    shortDefinition:
      'Tipo de golpe feito por ligação telefônica ou áudio (inclusive com voz imitada por inteligência artificial), como a falsa central 0800 do banco ou falso técnico de TI pedindo sua senha.',
    practicalTip:
      'Desligue e ligue você mesmo para o número oficial atrás do cartão ou para o telefone antigo do familiar antes de passar qualquer dado ou fazer PIX.',
    legalReference: 'Cartilha de Segurança para Internet — CERT.br',
  },
  {
    id: 'seg-2fa',
    term: '2FA (Verificação em Dois Fatores)',
    category: 'Segurança',
    shortDefinition:
      'Segunda camada de proteção além da senha: pede um código temporário ou PIN pessoal para entrar na conta (como no WhatsApp, Gov.br, e-mail e bancos).',
    practicalTip:
      'Ative o 2FA no WhatsApp e no e-mail hoje mesmo. Mesmo se alguém descobrir sua senha, não consegue entrar sem o segundo código.',
    legalReference: 'Cartilha de Segurança para Internet — CERT.br',
  },
  {
    id: 'seg-mesa-limpa',
    term: 'Mesa Limpa e Tela Bloqueada',
    category: 'Segurança',
    shortDefinition:
      'Hábito de não deixar senhas em post-its, papéis com dados pessoais expostos sobre a mesa ou impressora, nem sair da estação de trabalho com o computador destravado.',
    practicalTip:
      'Ao levantar da mesa no trabalho, pressione Win + L (Windows) ou Ctrl + Cmd + Q (Mac) para bloquear a tela na hora e guarde documentos em gaveta trancada.',
    legalReference: 'LGPD — Art. 46 (Medidas de segurança técnicas e administrativas)',
  },
  {
    id: 'seg-wifi-qr',
    term: 'Wi-Fi Público e QR Codes Suspeitos',
    category: 'Segurança',
    shortDefinition:
      'Redes Wi-Fi abertas sem senha e adesivos de QR Code colados sobre cartazes podem interceptar tráfego ou redirecionar o celular para páginas falsas.',
    practicalTip:
      'Evite abrir bancos ou Gov.br em Wi-Fi aberto (prefira 4G/5G). Ao escanear um QR Code na rua, confira o endereço do site antes de tocar.',
    legalReference: 'Cartilha de Segurança para Internet — CERT.br',
  },
  {
    id: 'seg-ransomware',
    term: 'Ransomware',
    category: 'Segurança',
    shortDefinition:
      'Código malicioso (malware) que trava e criptografa arquivos do computador ou da rede inteira, exibindo uma mensagem que exige pagamento de resgate para liberar os dados.',
    practicalTip:
      'Em caso de suspeita no trabalho, desconecte o cabo de rede/Wi-Fi na hora, nunca pague resgate e acione imediatamente a TI e o DPO.',
    legalReference: 'Cartilha CERT.br e LGPD, Art. 46 e Art. 48',
  },
  {
    id: 'seg-vpn',
    term: 'VPN (Rede Privada Virtual)',
    category: 'Segurança',
    shortDefinition:
      'Ferramenta que cria um "túnel" criptografado e protegido para acessar sistemas internos do trabalho quando você está em teletrabalho (home office).',
    practicalTip:
      'Servidores em teletrabalho devem sempre usar a VPN oficial do órgão ao acessar sistemas internos do Estado.',
    legalReference: 'LGPD — Art. 46 e Boas Práticas de Teletrabalho Seguro',
  },
  {
    id: 'seg-med',
    term: 'MED (Mecanismo Especial de Devolução do PIX)',
    category: 'Segurança',
    shortDefinition:
      'Recurso oficial e gratuito do Banco Central criado para tentar bloquear e devolver valores transferidos via Pix em casos de fraude, golpe ou falha operacional do banco (não vale para desacordo comercial ou erro de digitação).',
    practicalTip:
      'Se cair em um golpe de Pix, avise o seu banco imediatamente pelo canal oficial para acionar o MED (prazo máximo de 80 dias da transferência, mas quanto mais rápido, maior a chance de bloqueio) e registre boletim de ocorrência. Nunca pague terceiros que prometem "recuperar Pix".',
    legalReference: 'Banco Central do Brasil — Resolução BCB nº 1/2020 (Regulamento do Pix — MED)',
  },

  // ================= PERNAMBUCO & ÓRGÃOS =================
  {
    id: 'pe-orgaos',
    term: 'ANPD (Agência Nacional de Proteção de Dados)',
    category: 'Pernambuco',
    shortDefinition:
      'Agência reguladora federal (autarquia de natureza especial) responsável por zelar pela proteção de dados pessoais, fiscalizar o cumprimento da LGPD e do ECA Digital, publicar guias orientativos e receber petições de cidadãos.',
    practicalTip:
      'Se uma empresa ignorar seu pedido de direitos na LGPD, você pode registrar reclamação gratuita na ANPD (gov.br/anpd) ou no Procon.',
    legalReference: 'LGPD — Arts. 55-A e 55-J; Lei nº 15.211/2025; Lei nº 15.352/2026',
  },
  {
    id: 'pe-scge',
    term: 'SCGE-PE (Controladoria-Geral do Estado)',
    category: 'Pernambuco',
    shortDefinition:
      'Secretaria da Controladoria-Geral do Estado de Pernambuco. Coordena a Política Estadual de Proteção de Dados (Decreto PE nº 49.265/2020), a transparência ativa e a rede de Ouvidorias.',
    practicalTip:
      'Servidores públicos de PE encontram na SCGE-PE orientações, modelos e apoio técnico sobre LGPD, LAI e Ouvidoria.',
    legalReference: 'Decreto PE nº 49.265/2020 e Lei PE nº 14.804/2012',
  },
  {
    id: 'pe-expresso',
    term: 'Expresso Cidadão',
    category: 'Pernambuco',
    shortDefinition:
      'Centrais integradas de atendimento presencial do Governo de Pernambuco que reúnem emissão da Carteira de Identidade Nacional (CIN/RG), serviços do DETRAN-PE, trabalho e outros atendimentos em um só lugar.',
    practicalTip:
      'No atendimento presencial, leve apenas os documentos necessários e confira sempre os canais oficiais ".pe.gov.br" para agendamentos.',
    legalReference: 'Serviços Públicos Estaduais de Pernambuco',
  },
  {
    id: 'pe-sei',
    term: 'SEI-PE (Sistema Eletrônico de Informações)',
    category: 'Pernambuco',
    shortDefinition:
      'Sistema oficial usado pelos servidores públicos de Pernambuco para criar, tramitar e assinar processos administrativos digitais com rastreabilidade.',
    practicalTip:
      'Sua senha do SEI-PE é pessoal e intransferível. Desconfie de qualquer e-mail fora de ".pe.gov.br" pedindo atualização urgente de senha.',
    legalReference: 'Governança Digital do Estado de Pernambuco',
  },
  {
    id: 'pe-gre-upa-rmr',
    term: 'GRE, UPA e RMR (Siglas de Pernambuco)',
    category: 'Pernambuco',
    shortDefinition:
      'GRE = Gerência Regional de Educação (coordena escolas estaduais nas regiões); UPA = Unidade de Pronto Atendimento 24h (saúde); RMR = Região Metropolitana do Recife (Recife, Olinda, Jaboatão e municípios vizinhos).',
    practicalTip:
      'Escolas (GRE) lidam com dados de crianças/adolescentes (Art. 14 LGPD) e UPAs lidam com dados sensíveis de saúde (Art. 11 LGPD) — ambos exigem sigilo redobrado.',
    legalReference: 'LGPD — Arts. 11 e 14; Administração Pública de Pernambuco',
  },
];
