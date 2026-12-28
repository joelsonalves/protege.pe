import React, { useState } from 'react';
import { DerivedProgress, GameState } from '../types/game';
import { BADGES } from '../data/badges';

interface BadgesViewProps {
  state: GameState;
  progress: DerivedProgress;
  onUpdatePlayerName: (name: string) => void;
  onBackToMap: () => void;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildCertificateSvg(state: GameState, progress: DerivedProgress): string {
  const displayName = state.playerName.trim() || 'Participante de Pernambuco Protege';
  const roleLabel =
    state.activeRole === 'cidadao'
      ? 'Trilha Cidadão(ã) Pernambucano(a)'
      : 'Trilha Servidor(a) Público(a) de Pernambuco';
  const today = new Date().toLocaleDateString('pt-BR');
  const comps =
    progress.demonstratedCompetencies.length > 0
      ? progress.demonstratedCompetencies.slice(0, 6)
      : ['Introdução à LGPD, LAI e Segurança da Informação'];

  const checklist =
    state.activeRole === 'servidor'
      ? [
          '• Mesa Limpa e Tela Bloqueada (Win + L) ao sair',
          '• Tarjamento (LAI Art. 7º, § 2º) em vez de negar tudo',
          '• Comunicar incidentes ao Encarregado (DPO) do órgão / SCGE-PE',
        ]
      : [
          '• Perguntar a finalidade antes de informar CPF e dados',
          '• Desconfiar de urgência, links falsos e pedidos de SMS',
          '• Usar Portal da Transparência e Ouvidoria PE (LAI)',
        ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="790" viewBox="0 0 1120 790">
  <rect width="1120" height="790" fill="#faf6ef"/>
  <rect x="24" y="24" width="1072" height="742" rx="18" fill="#ffffff" stroke="#003b71" stroke-width="6"/>
  <rect x="38" y="38" width="1044" height="714" rx="12" fill="none" stroke="#d99b00" stroke-width="2" stroke-dasharray="8 5"/>
  <!-- Faixa Pernambuco -->
  <rect x="24" y="24" width="1072" height="16" fill="#003b71"/>
  <rect x="380" y="24" width="240" height="16" fill="#1b7a58"/>
  <rect x="620" y="24" width="240" height="16" fill="#d99b00"/>
  <rect x="860" y="24" width="236" height="16" fill="#c8432e"/>

  <text x="560" y="102" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="bold" fill="#003b71">
    CERTIFICADO SIMBÓLICO DE COMPETÊNCIAS
  </text>
  <text x="560" y="136" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" fill="#4a5568">
    Plataforma Educativa Pernambuco Protege — LGPD, LAI, Segurança e Privacidade
  </text>

  <text x="560" y="198" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#5c6778">
    Conferido a
  </text>
  <text x="560" y="246" text-anchor="middle" font-family="Georgia, serif" font-size="38" font-weight="bold" fill="#1a2433">
    ${escapeXml(displayName)}
  </text>
  <line x1="220" y1="262" x2="900" y2="262" stroke="#d99b00" stroke-width="2"/>

  <text x="560" y="302" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" fill="#003b71" font-weight="bold">
    ${escapeXml(roleLabel)} • Nível ${progress.level.level}: ${escapeXml(progress.level.title)}
  </text>
  <text x="560" y="332" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#4a5568">
    Pontuação alcançada: ${progress.totalXp} XP • ${progress.completedMissionCount}/${progress.totalMissionCount} missões concluídas • ${progress.unlockedBadgeIds.length}/${BADGES.length} insígnias
  </text>

  <!-- Caixa Competências -->
  <rect x="76" y="370" width="468" height="270" rx="12" fill="#f7f2e7" stroke="#dfd6c7" stroke-width="2"/>
  <text x="100" y="404" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#003b71">
    Competências Demonstradas:
  </text>
  ${comps
    .map(
      (c, i) =>
        `<text x="100" y="${438 + i * 31}" font-family="system-ui, sans-serif" font-size="14" fill="#1a2433">✓ ${escapeXml(c.slice(0, 56))}</text>`
    )
    .join('\n  ')}

  <!-- Caixa Guia Rápido -->
  <rect x="576" y="370" width="468" height="270" rx="12" fill="#e8f1fa" stroke="#c3daf0" stroke-width="2"/>
  <text x="600" y="404" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="#003b71">
    Checklist Prático de Bolso:
  </text>
  ${checklist
    .map(
      (line, i) =>
        `<text x="600" y="${442 + i * 38}" font-family="system-ui, sans-serif" font-size="14" fill="#1a2433">${escapeXml(line)}</text>`
    )
    .join('\n  ')}

  <text x="560" y="692" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" fill="#5c6778">
    Emitido localmente no navegador em ${escapeXml(today)} • Documento educativo autodeclaratório, sem validade como certificação oficial ou carga horária
  </text>
  <text x="560" y="716" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="#5c6778">
    Referências: LGPD (Lei nº 13.709/2018), LAI (Lei nº 12.527/2011), Lei PE nº 14.804/2012 e Decreto PE nº 49.265/2020
  </text>
</svg>`;
}

export const BadgesView: React.FC<BadgesViewProps> = ({
  state,
  progress,
  onUpdatePlayerName,
  onBackToMap,
}) => {
  const [downloadMsg, setDownloadMsg] = useState<string | null>(null);

  const handleDownloadCertificate = () => {
    const svgContent = buildCertificateSvg(state, progress);
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'certificado-pernambuco-protege.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadMsg(
      'Certificado SVG baixado com sucesso! Você pode abri-lo no navegador e imprimir ou salvar como PDF.'
    );
  };

  return (
    <div className="container">
      <div className="player-topbar no-print">
        <button type="button" className="btn btn-secondary btn-sm" onClick={onBackToMap}>
          ← Voltar ao Mapa
        </button>
      </div>

      <section className="panel-card" style={{ marginBottom: '1.5rem' }}>
        <div className="section-header">
          <div>
            <h1 className="section-title">Conquistas e Progresso</h1>
            <p className="section-subtitle">
              Nível {progress.level.level}: <strong>{progress.level.title}</strong> •{' '}
              {progress.totalXp} de {progress.maxPossibleXp} XP
            </p>
          </div>
          <span className="xp-pill">
            🏆 {progress.unlockedBadgeIds.length} / {BADGES.length} Insígnias
          </span>
        </div>

        <div className="progress-track light" style={{ marginBottom: '1.25rem' }}>
          <div
            className="progress-fill"
            style={{ width: `${Math.round((progress.totalXp / progress.maxPossibleXp) * 100)}%` }}
          />
        </div>

        <div className="badges-grid">
          {BADGES.map((badge) => {
            const unlocked = progress.unlockedBadgeIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`badge-card ${unlocked ? '' : 'locked'}`}
                style={{ borderTop: `4px solid ${unlocked ? badge.regionColor : '#cbd5e1'}` }}
              >
                <div className="badge-icon" aria-hidden="true">
                  {unlocked ? badge.icon : '🔒'}
                </div>
                <strong style={{ color: 'var(--pe-blue-dark)' }}>{badge.title}</strong>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {badge.description}
                </p>
                <span
                  className={`tag ${unlocked ? 'tag-done' : 'tag-region'}`}
                  style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}
                >
                  {unlocked ? 'Desbloqueada' : 'Bloqueada'}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Competency Portfolio & Local SVG Certificate */}
      <section className="panel-card" aria-labelledby="cert-heading">
        <h2 id="cert-heading" className="section-title" style={{ marginBottom: '0.35rem' }}>
          Portfólio de Competências & Certificado Simbólico
        </h2>
        <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
          Gere um certificado educativo simbólico e autodeclaratório 100% no seu navegador (sem
          enviar seu nome para nenhum servidor e sem validade como certificação oficial ou
          comprovação de carga horária), acompanhado das competências praticadas e de um checklist
          prático para o seu dia a dia em Pernambuco.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'flex-end' }}>
          <div style={{ flex: '1 1 260px' }}>
            <label
              htmlFor="player-name-input"
              style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}
            >
              Nome para exibir no certificado (opcional, salvo apenas localmente):
            </label>
            <input
              id="player-name-input"
              type="text"
              className="search-input"
              style={{ width: '100%' }}
              maxLength={60}
              placeholder="Ex.: Maria da Conceição"
              value={state.playerName}
              onChange={(e) => onUpdatePlayerName(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleDownloadCertificate}
            disabled={progress.completedMissionCount === 0}
            title={
              progress.completedMissionCount === 0
                ? 'Conclua pelo menos 1 missão para gerar seu certificado'
                : 'Baixar certificado em SVG'
            }
          >
            📜 Baixar Certificado (.svg)
          </button>
        </div>

        {progress.completedMissionCount === 0 && (
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.6rem' }}>
            Conclua pelo menos 1 missão no Mapa de Pernambuco para liberar o download do certificado.
          </p>
        )}

        {downloadMsg && (
          <div className="feedback-box ideal" role="status" style={{ marginTop: '0.85rem' }}>
            {downloadMsg}
          </div>
        )}
      </section>
    </div>
  );
};
