# Documento de Design e Especificação Final (EGM — Pós-Revisão Goldfish)
## Plataforma Educativa Gamificada: **Pernambuco Protege** (LGPD, LAI, Segurança e Privacidade)

---

## 1. Visão Geral e Síntese da Revisão EGM

**Pernambuco Protege** é uma plataforma web educativa, interativa e gamificada, 100% estática e pronta para **GitHub Pages**, voltada ao aprendizado prático de:
- **LGPD** (*Lei Geral de Proteção de Dados Pessoais* — Lei Federal nº 13.709/2018 e Decreto Estadual de Pernambuco nº 49.265/2020, que institui a Política Estadual de Proteção de Dados Pessoais);
- **LAI** (*Lei de Acesso à Informação* — Lei Federal nº 12.527/2011 e Lei Estadual de Pernambuco nº 14.804/2012);
- **Segurança da Informação e Privacidade no cotidiano**.

### Decisões incorporadas da Revisão EGM (5 personas Goldfish)
1. **Motor Unificado (`ScenarioPlayer`)**: Em vez de 4 motores separados, um único `ScenarioPlayer` renderiza 3 formatos visuais de cena (`dialogue` para cenários de PE, `document` para triagem LAI × LGPD, e `message` para detecção de golpes/phishing), além de 1 mini-jogo visual tátil dedicado (`CleanDeskGame` — SVG interativo + lista acessível por teclado).
2. **Entrada Direta + Modo Computador Compartilhado**: Sem parede obrigatória de onboarding. O usuário entra direto no mapa/jornada de Pernambuco com seletor imediato de papel (**Cidadão** / **Servidor Público**) e opção de **Modo Computador Compartilhado** (armazenamento apenas em memória, ideal para totens do Expresso Cidadão, escolas ou PCs de repartição).
3. **Privacidade Reforçada Tecnicamente**: Cabeçalho `<meta http-equiv="Content-Security-Policy">` com `connect-src 'none'` garantindo zero chamadas externas; `try/catch` para `SecurityError`/`QuotaExceededError` no `localStorage`; sincronização entre abas (`storage` event); exportação JSON (Art. 18, V da LGPD) e eliminação com confirmação em 2 passos (Art. 18, VI).
4. **Precisão Jurídica e Linguagem Clara**:
   - Distinção explícita entre **Tarjamento / Acesso Parcial** (Art. 7º, § 2º da LAI) e **Anonimização irreversível** (Art. 5º, XI e Art. 12 da LGPD).
   - Sigilo do denunciante ancorado na **Lei nº 13.460/2017** e **Art. 31 da LAI**.
   - Todas as siglas e órgãos pernambucanos (*Expresso Cidadão*, *UPA*, *SEI-PE*, *GRE*, *RMR*, *SCGE-PE*, *Ouvidoria*) explicados em linguagem simples e no **Guia de Bolso** (sempre desbloqueado).
   - **Divulgação progressiva da Base Legal** + marcação automática de **Pontos de Atenção** no Guia de Bolso quando o usuário escolhe uma opção de risco.
5. **Estado Determinístico e Certificado de Competências em SVG**: XP total, níveis e conquistas são derivados de forma pura a partir dos melhores resultados salvos (impossível duplicar XP ao repetir). O certificado é exportável como arquivo `.svg` autossuficiente e imprimível, listando competências demonstradas e um checklist prático do papel.

---

## 2. Contrato de Estado e Regras de Gamificação

### 2.1 `GameState` (`pe_protege_state_v1`)
```ts
export type Role = 'cidadao' | 'servidor';

export interface MissionOutcome {
  bestXp: number;
  maxXp: number;
  perfect: boolean;
  completedAt: string;
}

export interface GameState {
  schemaVersion: 1;
  playerName: string; // max 60 chars, opcional (usado no certificado)
  activeRole: Role;
  sharedDeviceMode: boolean; // se true, não persiste em localStorage
  missionProgress: Record<string, MissionOutcome>;
  cleanDeskFoundIds: string[]; // IDs dos 5 riscos corrigidos no Mesa Limpa
  attentionTopics: string[]; // IDs de termos do Guia de Bolso marcados por escolhas de risco
}
```

### 2.2 Cálculo Determinístico de XP e Níveis
- **Missões Narrativas / Laboratórios**: 8 missões completas (4 para **Cidadão**, 4 para **Servidor**), cada uma com 3 cenas (misturando diálogo, documento LAI e mensagem WhatsApp/e-mail).
  - Escolha ideal: **40 XP**
  - Escolha parcial/cautelosa: **20 XP**
  - Escolha de risco: **5 XP** (e adiciona o tema correspondente em `attentionTopics`)
  - Máximo por missão: **120 XP** (8 × 120 = **960 XP**).
- **Mini-Jogo Mesa Limpa (`CleanDeskGame`)**: 5 vulnerabilidades interativas em uma mesa de atendimento público (**25 XP** por item encontrado = **125 XP**; bônus de conclusão sem erros: **+15 XP** → até **140 XP**).
- **XP Total Máximo**: `960 + 140 = 1.100 XP` (XP compartilhado globalmente entre papéis, incentivando experimentar a visão tanto do cidadão quanto do servidor).
- **Níveis (5 patamares)**:
  1. `0 – 159 XP`: **Visitante do Marco Zero**
  2. `160 – 359 XP`: **Caminhante Consciente**
  3. `360 – 599 XP`: **Guardião do Agreste**
  4. `600 – 849 XP`: **Protetor da Transparência**
  5. `850+ XP`: **Mestre Pernambuco Protege**

### 2.3 Conquistas (8 Insígnias Determinísticas)
1. `primeiro-passo`: Concluir qualquer 1 missão.
2. `selo-marco-zero`: Concluir todas as missões da Região Metropolitana do Recife (Capital).
3. `forca-do-agreste`: Concluir todas as missões do Agreste (Caruaru).
4. `escudo-do-sertao`: Concluir todas as missões do Sertão (Petrolina).
5. `olho-de-lince`: Corrigir todos os 5 riscos no Laboratório Mesa Limpa.
6. `nota-dez`: Concluir qualquer missão com pontuação perfeita (100%).
7. `visao-completa`: Concluir pelo menos 1 missão como Cidadão e 1 como Servidor Público.
8. `guardiao-de-pe`: Atingir 600 XP ou mais (desbloqueia destaque máximo no Certificado de Competências).

### 2.4 Roteamento por Hash (`window.location.hash`)
- `#/mapa` — Tela principal com mapa ilustrado de Pernambuco, seletor de papel e locais por região
- `#/missao/<id>` — `ScenarioPlayer` (diálogo, documento LAI ou mensagem/phishing)
- `#/mesa-limpa` — `CleanDeskGame` (SVG interativo + lista acessível)
- `#/conquistas` — Progresso, insígnias e gerador de Certificado de Competências
- `#/guia` — Guia de Bolso pesquisável (LGPD, LAI, Segurança e órgãos de PE + filtro "Pontos de Atenção")
- `#/privacidade` — Painel LGPD local (inspeção de dados, modo compartilhado, exportação JSON e exclusão com confirmação)

---

## 3. Conteúdo Educativo por Região e Papel

| Região | Local em Pernambuco | Missão Cidadão | Missão Servidor Público | Formatos de Cena |
|---|---|---|---|---|
| **Capital / RMR (Recife & Olinda)** | Expresso Cidadão & Secretaria Estadual | *Atendimento no Expresso Cidadão*: coleta mínima de dados, golpe do falso protocolo no WhatsApp e pedido de informação pública | *Balcão, SEI-PE e Triagem LAI*: pedido de acesso à informação (prazo 20+10 dias), tarjamento de CPF (Art. 7º, § 2º LAI) e e-mail de phishing institucional | `dialogue`, `message`, `document` |
| **Agreste (Caruaru)** | UPA do Agreste & Feira de Caruaru | *Saúde e Dia a Dia no Agreste*: sigilo de exames na UPA (dados sensíveis), QR Code suspeito na Feira e Wi-Fi público | *Prontuário e Sigilo na UPA*: proteção de dados sensíveis de saúde (Art. 11 LGPD), envio indevido de prontuário no WhatsApp e acesso mínimo | `dialogue`, `message`, `document` |
| **Sertão (Petrolina)** | Escola Estadual (GRE) & Ouvidoria no Sertão | *Transparência no Sertão*: acompanhar obra pelo Portal da Transparência (transparência ativa/passiva), denúncia segura na Ouvidoria e direitos da criança na escola | *Escola, GRE e Ouvidoria*: dados de crianças e adolescentes (Art. 14 LGPD), fotos de estudantes em redes sociais e sigilo de identidade do denunciante (Lei 13.460/2017) | `dialogue`, `document`, `message` |
| **Bônus Estadual (Recife & Interior)** | Laboratórios Práticos | *Detector de Golpes do Dia a Dia* (cidadão) | *Triagem LAI × LGPD* (servidor) + *Mesa Limpa* (ambos) | `message`, `document`, `svg-lab` |

---

## 4. Deploy no GitHub Pages e Verificação
- `vite.config.ts` com `base: './'`.
- `.github/workflows/deploy.yml` usando Node 20, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4` com `permissions: { contents: read, pages: write, id-token: write }`.
- Testes unitários com **Vitest** cobrindo motor determinístico de XP/níveis/badges, `storage.ts` (corrupção, `SecurityError`, modo compartilhado, sanitização e exportação) e integridade referencial dos dados (`missions` → `glossary`).
- Aviso educativo no rodapé esclarecendo caráter pedagógico e indicando a **SCGE-PE** (Secretaria da Controladoria-Geral do Estado de Pernambuco) e o Encarregado de Dados (Decreto PE nº 49.265/2020) para casos reais.
