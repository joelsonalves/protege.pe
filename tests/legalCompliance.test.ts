import { describe, it, expect } from 'vitest';
import { MISSIONS } from '../src/data/missions';
import { GLOSSARY_ENTRIES } from '../src/data/glossary';
import { OFFICIAL_SOURCES } from '../src/data/sources';
import { getShuffledChoices } from '../src/utils/shuffleChoices';
import indexHtmlRaw from '../index.html?raw';
import appTsxRaw from '../src/App.tsx?raw';
import badgesTsxRaw from '../src/components/BadgesView.tsx?raw';

const APPROVED_OFFICIAL_DOMAINS = [
  'www.planalto.gov.br',
  'legis.alepe.pe.gov.br',
  'www.gov.br',
  'cartilha.cert.br',
  'www.transparencia.pe.gov.br',
  'www.ouvidoria.pe.gov.br',
  'www.scge.pe.gov.br',
];

describe('Perícia Jurídica Automatizada — Conformidade LGPD, LAI e Segurança', () => {
  it('valida todas as fontes oficiais (domínios confiáveis e URLs estruturadas na Alepe)', () => {
    const requiredIds = [
      'lgpd-federal',
      'decreto-pe-lgpd',
      'lai-federal',
      'lai-pe',
      'lei-usuario-servicos',
      'eca-digital',
      'anpd-poder-publico',
      'cartilha-certbr',
      'portal-transparencia-pe',
      'ouvidoria-pe',
    ];

    const sourceIds = new Set(OFFICIAL_SOURCES.map((s) => s.id));
    for (const id of requiredIds) {
      expect(sourceIds.has(id), `Fonte oficial obrigatória ausente: ${id}`).toBe(true);
    }

    for (const source of OFFICIAL_SOURCES) {
      const parsed = new URL(source.url);
      expect(parsed.protocol).toBe('https:');
      expect(
        APPROVED_OFFICIAL_DOMAINS.includes(parsed.hostname),
        `Domínio não homologado em sources.ts: ${source.url}`
      ).toBe(true);

      // Evita regressão para IDs numéricos arbitrários no Alepe Legis
      if (parsed.hostname === 'legis.alepe.pe.gov.br') {
        expect(source.url).not.toMatch(/texto\.aspx\?id=\d+/i);
        expect(source.url).toMatch(/tiponorma=\d+&numero=\d+/i);
      }
    }
  });

  it('bloqueia regressões de inconformidade legal conhecidas em todas as missões', () => {
    const forbiddenPatterns: Array<{ regex: RegExp; reason: string }> = [
      {
        regex: /Guia ANPD sobre Concursos Públicos/i,
        reason: 'Publicação inexistente na ANPD (usar Guia Orientativo sobre o Poder Público).',
      },
      {
        regex: /CPF[^.\n]{0,40}dado mais sensível/i,
        reason: 'CPF é dado pessoal comum/identificador direto, não dado sensível do Art. 5º, II.',
      },
      {
        regex: /Art\.?\s*8º,\s*§§?\s*2º\s*e\s*4º\s*—\s*Consentimento destacado/i,
        reason: 'Consentimento em cláusula destacada está no Art. 8º, § 1º (não § 2º).',
      },
      {
        regex: /LAI,\s*Arts?\.?\s*15\s*e\s*16\s*—\s*Instâncias recursais/i,
        reason: 'Art. 16 da LAI trata da CGU federal; em PE citar Lei PE nº 14.804/2012.',
      },
      {
        regex: /(?<!não levam\s)multa da ANPD/i,
        reason: 'Órgãos públicos não sofrem multa pecuniária da ANPD (LGPD, Art. 52, § 3º).',
      },
    ];

    for (const mission of MISSIONS) {
      for (const scene of mission.scenes) {
        const texts = [
          scene.narrative,
          ...scene.choices.flatMap((c) => [c.label, c.consequence, c.legalBasis]),
        ];

        for (const text of texts) {
          for (const rule of forbiddenPatterns) {
            expect(
              rule.regex.test(text),
              `Inconformidade detectada em ${mission.id}/${scene.id}: ${rule.reason}`
            ).toBe(false);
          }
        }
      }
    }
  });

  it('garante qualidade pedagógica e jurídica de 100% dos desafios (unicidade, 4 opções, base legal e -XP)', () => {
    const glossaryIds = new Set(GLOSSARY_ENTRIES.map((g) => g.id));
    const narratives = new Set<string>();
    const idealPositions = new Set<number>();

    for (const mission of MISSIONS) {
      expect(mission.scenes.length).toBeGreaterThanOrEqual(3);

      for (const scene of mission.scenes) {
        expect(narratives.has(scene.narrative), `Narrativa duplicada em ${scene.id}`).toBe(false);
        narratives.add(scene.narrative);

        expect(scene.choices.length, `Menos de 4 opções em ${scene.id}`).toBeGreaterThanOrEqual(4);

        const idealChoices = scene.choices.filter((c) => c.quality === 'ideal');
        const partialChoices = scene.choices.filter((c) => c.quality === 'partial');
        const riskyChoices = scene.choices.filter((c) => c.quality === 'risky');
        const criticalChoices = scene.choices.filter((c) => c.quality === 'critical');

        expect(idealChoices.length, `Cena ${scene.id} deve ter exatamente 1 opção ideal`).toBe(1);
        expect(partialChoices.length, `Cena ${scene.id} deve ter 1 opção parcial`).toBe(1);
        expect(riskyChoices.length, `Cena ${scene.id} deve ter 1 opção de risco moderado`).toBe(1);
        expect(criticalChoices.length, `Cena ${scene.id} deve ter 1 opção de risco alto`).toBe(1);

        // Apenas a opção 100% correta (ideal) pode ter pontuação positiva
        const positiveChoices = scene.choices.filter((c) => c.xp > 0);
        expect(positiveChoices.length, `Cena ${scene.id} só pode ter 1 opção positiva`).toBe(1);

        for (const choice of scene.choices) {
          expect(choice.legalBasis.trim().length, `Base legal vazia em ${scene.id}/${choice.id}`).toBeGreaterThan(10);
          expect(choice.consequence.trim().length, `Consequência vazia em ${scene.id}/${choice.id}`).toBeGreaterThan(15);
          expect(glossaryIds.has(choice.glossaryTopicId), `Termo inexistente no glossário em ${scene.id}`).toBe(true);

          if (choice.quality === 'ideal') {
            expect(choice.xp).toBe(40);
          } else if (choice.quality === 'partial') {
            expect(choice.xp).toBe(-10);
          } else if (choice.quality === 'risky') {
            expect(choice.xp).toBe(-20);
          } else if (choice.quality === 'critical') {
            expect(choice.xp).toBe(-40);
          }
        }

        const shuffled = getShuffledChoices(scene.id, scene.choices);
        idealPositions.add(shuffled.findIndex((c) => c.quality === 'ideal'));
      }
    }

    expect(idealPositions.size).toBe(4);
  });

  it('valida conformidade jurídica e cobertura do Glossário A–Z', () => {
    expect(GLOSSARY_ENTRIES.length).toBeGreaterThanOrEqual(35);
    expect(new Set(GLOSSARY_ENTRIES.map((g) => g.id)).size).toBe(GLOSSARY_ENTRIES.length);

    const categories = new Set(GLOSSARY_ENTRIES.map((g) => g.category));
    expect(categories.has('LGPD')).toBe(true);
    expect(categories.has('LAI')).toBe(true);
    expect(categories.has('ECA Digital')).toBe(true);
    expect(categories.has('Segurança')).toBe(true);
    expect(categories.has('Pernambuco')).toBe(true);

    const criancas = GLOSSARY_ENTRIES.find((g) => g.id === 'lgpd-criancas');
    expect(criancas?.legalReference).toContain('Enunciado CD/ANPD nº 1/2023');

    const ecaDigital = GLOSSARY_ENTRIES.find((g) => g.id === 'eca-digital');
    expect(ecaDigital?.legalReference).toContain('15.211/2025');

    const tarjamento = GLOSSARY_ENTRIES.find((g) => g.id === 'lai-tarjamento');
    expect(tarjamento?.shortDefinition).toContain('meios razoáveis');
    expect(tarjamento?.shortDefinition).not.toMatch(/técnico irreversível/i);

    const ouvidoria = GLOSSARY_ENTRIES.find((g) => g.id === 'ouvidoria-sigilo');
    expect(ouvidoria?.legalReference).toContain('Art. 10, § 7º');
  });

  it('garante avisos legais obrigatórios e política de privacidade (CSP, rodapé e certificado)', () => {
    expect(indexHtmlRaw).toContain("connect-src 'none'");

    const appTsx = appTsxRaw.replace(/\s+/g, ' ');
    expect(appTsx).toContain('não substitui orientação jurídica');
    expect(appTsx).toContain('canal oficial de protocolo');
    expect(appTsx).toContain('ANPD');

    const badgesTsx = badgesTsxRaw.replace(/\s+/g, ' ');
    expect(badgesTsx).toContain('sem validade como certificação oficial');
  });
});
