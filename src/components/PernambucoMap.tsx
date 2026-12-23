import React, { useState } from 'react';
import { DerivedProgress, GameState, Mission, RegionId, Role } from '../types/game';
import { REGIONS } from '../data/regions';
import { CLEAN_DESK_ITEMS } from '../data/cleanDesk';
import { SceneArtwork } from './SceneArtwork';

interface PernambucoMapProps {
  state: GameState;
  missions: Mission[];
  progress: DerivedProgress;
  onChangeRole: (role: Role) => void;
  onToggleSharedMode: (enabled: boolean) => void;
  onStartMission: (missionId: string) => void;
  onOpenCleanDesk: () => void;
  onOpenSources: () => void;
}

function getStars(bestXp: number, maxXp: number): string {
  const ratio = bestXp / maxXp;
  if (ratio >= 1) return '⭐⭐⭐';
  if (ratio >= 0.6) return '⭐⭐☆';
  return '⭐☆☆';
}

export const PernambucoMap: React.FC<PernambucoMapProps> = ({
  state,
  missions,
  progress,
  onChangeRole,
  onToggleSharedMode,
  onStartMission,
  onOpenCleanDesk,
  onOpenSources,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<RegionId | 'all'>('all');

  const roleMissions = missions.filter((m) => m.role === state.activeRole);
  const visibleMissions =
    selectedRegion === 'all'
      ? roleMissions
      : roleMissions.filter((m) => m.regionId === selectedRegion);

  const regionNameById = Object.fromEntries(REGIONS.map((r) => [r.id, r.name]));

  return (
    <div className="container">
      {/* Hero estilo aventura Interland */}
      <section className="hero-card" aria-labelledby="hero-heading">
        <div className="hero-grid">
          <div>
            <span className="hero-eyebrow">
              🛡️ Gratuito • Sem cadastro • Tudo fica salvo só no seu navegador
            </span>
            <h1 id="hero-heading" className="hero-title">
              Viaje por Pernambuco e vire craque em Privacidade e Transparência!
            </h1>
            <p className="hero-desc">
              Aprenda LGPD, LAI e segurança digital de um jeito leve e divertido. Escolha seu papel
              e encare desafios reais do Recife Antigo, de Caruaru e de Petrolina.
            </p>

            <div className="role-switcher" role="group" aria-label="Escolha seu papel na aventura">
              <button
                type="button"
                className={`role-btn ${state.activeRole === 'cidadao' ? 'active' : ''}`}
                aria-pressed={state.activeRole === 'cidadao'}
                onClick={() => onChangeRole('cidadao')}
              >
                🙋 Sou Cidadão(ã)
              </button>
              <button
                type="button"
                className={`role-btn ${state.activeRole === 'servidor' ? 'active' : ''}`}
                aria-pressed={state.activeRole === 'servidor'}
                onClick={() => onChangeRole('servidor')}
              >
                🏛️ Sou Servidor(a) de PE
              </button>
            </div>

            <div>
              <label className="shared-toggle">
                <input
                  type="checkbox"
                  checked={state.sharedDeviceMode}
                  onChange={(e) => onToggleSharedMode(e.target.checked)}
                />
                <span>
                  Estou em um computador compartilhado (não salvar meu progresso neste navegador)
                </span>
              </label>
            </div>
          </div>

          <div className="hero-progress-box" aria-label="Seu painel de aventura">
            <div className="level-row">
              <span className="level-label">
                🚀 Nível {progress.level.level} • {progress.level.title}
              </span>
              <span className="level-xp">
                {progress.totalXp} / {progress.maxPossibleXp} XP
              </span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={progress.progressPercentInLevel}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progresso no nível atual"
            >
              <div
                className="progress-fill"
                style={{ width: `${progress.progressPercentInLevel}%` }}
              />
            </div>
            <div className="hero-stats-mini">
              <div className="hero-stat-tile">
                Missões
                <strong>
                  {progress.completedMissionCount}/{progress.totalMissionCount}
                </strong>
              </div>
              <div className="hero-stat-tile">
                Insígnias
                <strong>{progress.unlockedBadgeIds.length}/8</strong>
              </div>
              <div className="hero-stat-tile">
                Mesa Limpa
                <strong>
                  {state.cleanDeskFoundIds.length}/{CLEAN_DESK_ITEMS.length}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mundos de Pernambuco (Inspirado nas Ilhas do Interland) */}
      <section className="map-visual-card" aria-labelledby="map-heading">
        <div className="section-header">
          <div>
            <h2 id="map-heading" className="section-title">
              Escolha seu destino em Pernambuco
            </h2>
            <p className="section-subtitle">
              Mostrando a{' '}
              <strong>
                {state.activeRole === 'cidadao'
                  ? 'Trilha do Cidadão Pernambucano'
                  : 'Trilha do Servidor Público de Pernambuco'}
              </strong>
              . Você pode trocar de papel a qualquer hora sem perder seus pontos!
            </p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenSources}>
            📚 Ver Fontes Consultadas
          </button>
        </div>

        <div className="worlds-grid" role="tablist" aria-label="Filtrar destinos por região de Pernambuco">
          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === 'all'}
            className={`world-pill-card world-all ${selectedRegion === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedRegion('all')}
          >
            <span className="world-title">🗺️ Todo Pernambuco</span>
            <span className="world-sub">Ver todas as {roleMissions.length} missões deste papel</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === 'capital'}
            className={`world-pill-card world-capital ${selectedRegion === 'capital' ? 'active' : ''}`}
            onClick={() => setSelectedRegion('capital')}
          >
            <span className="world-title">🌊 Litoral & Recife Antigo</span>
            <span className="world-sub">Expresso Cidadão e Secretarias</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === 'agreste'}
            className={`world-pill-card world-agreste ${selectedRegion === 'agreste' ? 'active' : ''}`}
            onClick={() => setSelectedRegion('agreste')}
          >
            <span className="world-title">🌵 Agreste & Caruaru</span>
            <span className="world-sub">UPA 24h e Feira de Caruaru</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === 'sertao'}
            className={`world-pill-card world-sertao ${selectedRegion === 'sertao' ? 'active' : ''}`}
            onClick={() => setSelectedRegion('sertao')}
          >
            <span className="world-title">☀️ Sertão & Petrolina</span>
            <span className="world-sub">Escola Estadual e Ouvidoria</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === 'estadual'}
            className={`world-pill-card world-estadual ${selectedRegion === 'estadual' ? 'active' : ''}`}
            onClick={() => setSelectedRegion('estadual')}
          >
            <span className="world-title">⚡ Laboratório Digital</span>
            <span className="world-sub">Treino prático de golpes e LAI</span>
          </button>
        </div>

        {/* Cards de Missões com Imagens Realistas */}
        <div className="missions-grid">
          {visibleMissions.map((mission) => {
            const outcome = state.missionProgress[mission.id];
            const maxXp = mission.scenes.length * 40;
            return (
              <article key={mission.id} className="mission-card">
                <div className="mission-scene-banner">
                  <SceneArtwork theme={mission.sceneTheme} compact />
                  <span className="scene-badge-float">
                    {regionNameById[mission.regionId]}
                  </span>
                  {outcome && (
                    <span className="scene-stars-float" aria-label={`Desempenho: ${outcome.bestXp} de ${maxXp} XP`}>
                      {getStars(outcome.bestXp, maxXp)}
                    </span>
                  )}
                </div>
                <div className="mission-body">
                  <div className="mission-meta">
                    <span className="tag tag-region">📍 {mission.locationName}</span>
                    {outcome ? (
                      <span className={`tag ${outcome.perfect ? 'tag-perfect' : 'tag-done'}`}>
                        {outcome.perfect ? '100% Perfeito' : `${outcome.bestXp}/${maxXp} XP`}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>
                        ⏱️ {mission.estimatedMinutes} min • {maxXp} XP
                      </span>
                    )}
                  </div>
                  <h3 className="mission-title">{mission.title}</h3>
                  <p className="mission-desc">{mission.subtitle}</p>
                  <div className="mission-footer">
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {mission.scenes.length} desafios práticos
                    </span>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onStartMission(mission.id)}
                    >
                      {outcome ? 'Jogar de novo →' : 'Jogar agora →'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Mini-Jogo Interativo Mesa Limpa */}
      <section className="lab-spotlight" aria-labelledby="lab-desk-heading">
        <div style={{ maxWidth: '660px' }}>
          <span className="tag tag-perfect" style={{ marginBottom: '0.45rem' }}>
            🔍 Desafio Visual • Para Cidadãos e Servidores
          </span>
          <h2 id="lab-desk-heading" className="section-title" style={{ marginTop: '0.2rem' }}>
            Jogo da Mesa Limpa: ache os 5 descuidos no balcão!
          </h2>
          <p className="section-subtitle">
            Olhe com atenção para a mesa de um órgão público em Pernambuco e clique nos 5 erros de
            segurança (senha anotada, tela aberta, documentos à vista, pen drive estranho e folhas
            na impressora).
          </p>
        </div>
        <div>
          <button type="button" className="btn btn-accent" onClick={onOpenCleanDesk}>
            {state.cleanDeskFoundIds.length === CLEAN_DESK_ITEMS.length
              ? '✓ Jogar Mesa Limpa de novo'
              : `Abrir Mesa Limpa (${state.cleanDeskFoundIds.length}/${CLEAN_DESK_ITEMS.length}) →`}
          </button>
        </div>
      </section>
    </div>
  );
};
