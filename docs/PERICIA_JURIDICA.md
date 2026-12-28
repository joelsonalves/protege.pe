# Relatório de Perícia Jurídica e Técnica — Pernambuco Protege

**Data da Perícia:** 28/12/2026  
**Escopo Auditado:** 100% do conteúdo educativo e jurídico da plataforma:
- **50 missões únicas / 150 desafios** (`cidadaoLote1.ts`, `cidadaoLote2.ts`, `cidadaoLote3.ts`, `servidorLote1.ts`, `servidorLote2.ts`, `servidorLote3.ts`)
- **Guia de Bolso** (`src/data/glossary.ts`)
- **Fontes Oficiais** (`src/data/sources.ts`)
- **Jogo Dinâmico Mesa Limpa** (`src/data/cleanDesk.ts`)
- **Interface de Privacidade, Certificado e Rodapé** (`PrivacyPanel.tsx`, `BadgesView.tsx`, `App.tsx`, `storage.ts`)

**Legislação e Referências Verificadas:**
- LGPD (Lei Federal nº 13.709/2018) e Enunciado CD/ANPD nº 1/2023
- Decreto Estadual de Pernambuco nº 49.265/2020 (Política Estadual de Proteção de Dados Pessoais — PEPDP / SCGE-PE)
- LAI (Lei Federal nº 12.527/2011)
- Lei Estadual de Pernambuco nº 14.804/2012 (LAI do Poder Executivo Estadual)
- Código de Defesa do Usuário de Serviços Públicos (Lei nº 13.460/2017)
- Lei nº 5.553/1968, Lei nº 8.069/1990 (ECA), Lei nº 8.159/1991 (Arquivos Públicos), Lei nº 14.133/2021 (Licitações)
- Cartilha de Segurança CERT.br e Mecanismo Especial de Devolução (MED — Banco Central)

---

## Principais Correções Aplicadas (100% Resolvidas)

### Achados Críticos Corrigidos (6)
1. **URLs do Portal Alepe Legis (`src/data/sources.ts`)**: Substituídos os IDs numéricos incorretos do Decreto PE nº 49.265/2020 e da Lei PE nº 14.804/2012 por URLs estruturadas oficiais (`tiponorma=6&numero=49265&complemento=0&ano=2020` e `tiponorma=1&numero=14804&complemento=0&ano=2012`), além da separação do cartão oficial da Ouvidoria-Geral do Estado (`https://www.ouvidoria.pe.gov.br/`, Disque 162).
2. **Reset real do `localStorage` (`src/App.tsx`)**: Corrigido o comportamento em que o `useEffect` recriava a chave `pe_protege_state_v1` imediatamente após o clique em "Apagar todos os meus dados". Agora a exclusão remove efetivamente a chave sem regravá-la.
3. **Consentimento destacado na LGPD (`cidadaoLote3.ts` — `c3-tel-2`)**: Corrigida a citação do Art. 8º, `§ 2º` (ônus da prova) para **`§ 1º` e `§ 4º`** (cláusula destacada e nulidade de autorização genérica).
4. **Origem dos dados e oposição ao telemarketing sem consentimento (`cidadaoLote3.ts` — `c3-tel-1`)**: Corrigido o enquadramento para **LGPD, Art. 18, IV, VII e § 2º, e Art. 19, II** (origem dos dados está no Art. 19, II; quando nunca houve consentimento, aplica-se eliminação/oposição, não revogação pelo inciso IX).
5. **Publicação inexistente da ANPD (`servidorLote2.ts` — `s2-doe-2`)**: Removida referência ao título inexistente *"Guia ANPD sobre Concursos Públicos"*, substituída pelo documento oficial **Guia Orientativo — Tratamento de Dados Pessoais pelo Poder Público (ANPD)**.

### Achados Moderados e de Precisão Corrigidos (17+)
- **Sanções da ANPD ao Poder Público (`servidorLote3.ts` — `s3-rip-1`)**: Explicado corretamente o **Art. 52, § 3º da LGPD** (órgãos públicos não sofrem multa pecuniária da ANPD, mas ficam sujeitos a advertência, publicização, bloqueio/eliminação de dados e responsabilização de agentes).
- **Dados de Crianças e Adolescentes (`glossary.ts` — `lgpd-criancas`)**: Atualizado conforme o **Enunciado CD/ANPD nº 1/2023**, esclarecendo que políticas públicas e obrigação legal (ex.: escola e SUS) também fundamentam o tratamento no melhor interesse, reservando o consentimento específico e em destaque (Art. 14, § 1º) às hipóteses baseadas em consentimento (como fotos em redes sociais).
- **Anonimização (`glossary.ts` — `lai-tarjamento`)**: Ajustada a definição para o texto exato da LGPD (Art. 5º, XI e Art. 12: *meios técnicos razoáveis e disponíveis na ocasião do tratamento*, sem exigência de irreversibilidade absoluta).
- **Classificação do CPF (`cidadaoLote3.ts` — `c3-ia-2` e `servidorLote1.ts` — `s1-olinda-2`)**: Removido o uso impreciso de "dado sensível" para CPF/endereço (que são dados pessoais comuns/identificadores diretos, reservando "dado pessoal sensível" estritamente ao rol do Art. 5º, II).
- **Exceção de uso particular na LGPD (`cidadaoLote3.ts` — `c3-ass-3` e `cidadaoLote1.ts` — `c1-feira-1`)**: Fotos/exames expostos por pessoa natural em uso particular não econômico enquadrados no **ECA (Arts. 17–18)**, **CF/88 (Art. 5º, X)** e **Código Civil (Art. 20)**, respeitando o Art. 4º, I da LGPD.
- **Pesquisa em Saúde Pública (`servidorLote1.ts` — `s1-lai-2`)**: Base legal corrigida de Art. 7º, IV (dados comuns) para **Art. 11, II, "c", Art. 12 e Art. 13** (dados sensíveis de saúde).
- **Limites ao sigilo sobre direitos humanos (`servidorLote2.ts` — `s2-cla-3`)**: Alinhado exatamente ao **Art. 21, caput e parágrafo único da LAI** (violações praticadas por agentes públicos ou a mando de autoridades públicas).
- **Instâncias recursais estaduais na LAI (`cidadaoLote2.ts` — `c2-lai-1`)**: Corrigida a citação do Art. 16 federal (CGU) para **LAI Art. 15 e Lei PE nº 14.804/2012, Arts. 18 e 19**.
- **Prevenção vs. Comunicação de Incidentes (`cleanDesk.ts` — `pendrive-achado` e `servidorLote1.ts` — `s1-palacio-3`)**: Prevenção ancorada em **LGPD Art. 6º, VIII e Art. 46** (reservando o Art. 48 à comunicação de incidentes ocorridos).
- **Opções parciais corrigidas (`cidadaoLote1.ts`)**: Reestruturadas 3 opções `partial` (`c1-petrolina-3`, `c1-garanhuns-1`, `c1-ipojuca-1`) para jamais premiar condutas de alto risco ou afirmações juridicamente incorretas.
- **Transparência do Painel de Privacidade, Certificado e Rodapé (`PrivacyPanel.tsx`, `BadgesView.tsx`, `App.tsx`)**: Precisadas as referências ao Art. 18, II/V/VI, escopo da CSP, caráter independente da plataforma (não é canal oficial de protocolo), menção à ANPD para cidadãos e aviso expresso de que o certificado simbólico não tem validade oficial nem comprova carga horária.

---

## Parecer Final
Após a aplicação integral de todas as correções acima e a validação pelos testes automatizados (`npm test`) e build de produção (`npm run build`), todo o conteúdo auditado encontra-se **CONFORME** com a legislação federal e estadual de Pernambuco vigente.
