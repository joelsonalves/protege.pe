# Protege PE — LGPD, LAI, ECA Digital, Segurança e Privacidade

Plataforma educativa gamificada, 100% estática e pronta para **GitHub Pages**, desenvolvida seguindo o **EGM (Engineered Goldfish Method)**. Ensina na prática **LGPD**, **LAI**, **Segurança da Informação** e **Privacidade** a partir de dois papéis — **Cidadão(ã) Pernambucano(a)** e **Servidor(a) Público(a) de Pernambuco** — em cenários acolhedores da Capital/RMR, do Agreste e do Sertão.

## Destaques

- **Cenários de Pernambuco**: Expresso Cidadão (Recife Antigo), Secretaria Estadual / Palácio do Campo das Princesas, UPA do Agreste e Feira de Caruaru, Escola Estadual / GRE e Ouvidoria no Sertão (Petrolina), além de laboratórios práticos estaduais.
- **Papéis Alternáveis**: Alterne entre **Cidadão** e **Servidor Público** a qualquer momento mantendo todo o progresso salvo.
- **Gamificação Completa**:
  - **8 Missões Interativas** combinando cenas de diálogo, triagem de documentos (**LAI × LGPD**) e detecção de golpes (**WhatsApp e E-mail**);
  - **Laboratório Mesa Limpa (Olho de Lince)**: mini-jogo visual em SVG interativo (acessível por mouse e teclado) para encontrar e corrigir 5 falhas reais em um balcão de atendimento público;
  - **XP determinístico, 5 níveis, 8 insígnias** e **Certificado Simbólico de Competências** exportável em `.svg` (100% gerado no navegador);
  - **Guia de Bolso pesquisável** (sempre desbloqueado) com marcação automática de **Pontos de Atenção** quando o usuário escolhe uma opção de risco.
- **Privacidade por Design (Zero Backend)**:
  - Todos os dados ficam exclusivamente no `localStorage` do navegador do usuário (`pe_protege_state_v1`);
  - Cabeçalho `Content-Security-Policy` com `connect-src 'none'` (zero chamadas externas, zero cookies, zero rastreadores);
  - **Modo Computador Compartilhado** (armazenamento apenas em memória para totens, escolas ou PCs de repartição);
  - Painel **Minha Privacidade** para inspecionar o JSON salvo, exportar backup `.json` (Art. 18, V da LGPD) e apagar tudo com confirmação (Art. 18, VI).

## Como executar localmente

```bash
npm install
npm run dev
```

Para rodar os testes unitários e gerar o build de produção:

```bash
npm test
npm run build
```

## Fluxo de Branches e Deploy no GitHub Pages

O repositório segue a estrutura de **3 branches**:
- **`dev`**: desenvolvimento contínuo (executa testes, Perícia Jurídica e build no CI);
- **`homolog`**: homologação e revisão antes de produção (executa testes, Perícia Jurídica e build no CI);
- **`main`**: produção — dispara automaticamente o deploy no **GitHub Pages** via [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

Para publicar inicialmente no GitHub:

1. Crie o repositório no GitHub e adicione o remoto:
   ```bash
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
   git push -u origin main homolog dev
   ```
2. No GitHub, acesse **Settings → Pages → Build and deployment → Source** e selecione **GitHub Actions**.
3. Promova alterações sempre no fluxo `dev` → `homolog` → `main`.

## Documentação EGM

O documento de design e as decisões incorporadas a partir da revisão multi-persona EGM (Design, Zoom-Out, Comprehension, Implementation Readiness e Inventive Catalyst) estão registrados em [docs/DESIGN.md](docs/DESIGN.md).

## Aviso Educativo

Esta plataforma tem caráter exclusivamente educativo e não substitui parecer jurídico oficial. Em casos reais envolvendo incidentes de dados ou pedidos formais no Executivo estadual de Pernambuco, consulte o Encarregado pelo Tratamento de Dados Pessoais (DPO) do órgão ou a **SCGE-PE** (Decreto PE nº 49.265/2020 e Lei PE nº 14.804/2012).
