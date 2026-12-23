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
}

export const PernambucoMap: React.FC<PernambucoMapProps> = ({
  state,
  missions,
  progress,
  onChangeRole,
  onToggleSharedMode,
  onStartMission,
  onOpenCleanDesk,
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
      {/* Hero with Role Switcher & Progress */}
      <section className="hero-card" aria-labelledby="hero-heading">
        <div className="hero-grid">
          <div>
            <span className="hero-eyebrow">
              100% Gratuito • Sem Cadastro • Dados salvos apenas no seu navegador
            </span>
            <h1 id="hero-heading" className="hero-title">
              Explore Pernambuco e domine LGPD, LAI e Privacidade na prática
            </h1>
            <p className="hero-desc">
              Escolha seu papel para vivenciar situações reais em órgãos públicos e no dia a dia —
              do Recife Antigo à Feira de Caruaru e às margens do São Francisco em Petrolina.
            </p>

            <div className="role-switcher" role="group" aria-label="Escolha seu papel na plataforma">
              <button
                type="button"
                className={`role-btn ${state.activeRole === 'cidadao' ? 'active' : ''}`}
                aria-pressed={state.activeRole === 'cidadao'}
                onClick={() => onChangeRole('cidadao')}
              >
                🙋 Cidadão(ã) Pernambucano(a)
              </button>
              <button
                type="button"
                className={`role-btn ${state.activeRole === 'servidor' ? 'active' : ''}`}
                aria-pressed={state.activeRole === 'servidor'}
                onClick={() => onChangeRole('servidor')}
              >
                🏛️ Servidor(a) Público(a) de PE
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
                  Modo computador compartilhado (não salvar progresso neste navegador — ideal para
                  totens, escolas ou PCs de repartição)
                </span>
              </label>
            </div>
          </div>

          <div className="hero-progress-box" aria-label="Seu progresso atual">
            <div className="level-row">
              <span className="level-label">
                Nível {progress.level.level} • {progress.level.title}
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
              <span>
                Missões concluídas: <strong>{progress.completedMissionCount}/{progress.totalMissionCount}</strong>
              </span>
              <span>
                Insígnias: <strong>{progress.unlockedBadgeIds.length}/8</strong>
              </span>
              <span>
                Mesa Limpa: <strong>{state.cleanDeskFoundIds.length}/{CLEAN_DESK_ITEMS.length}</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stylized Route Map of Pernambuco */}
      <section className="map-visual-card" aria-labelledby="map-heading">
        <div className="section-header">
          <div>
            <h2 id="map-heading" className="section-title">
              Rota de Pernambuco — {state.activeRole === 'cidadao' ? 'Trilha do Cidadão' : 'Trilha do Servidor Estadual'}
            </h2>
            <p className="section-subtitle">
              Clique em uma região no mapa ou filtre abaixo. Você pode alternar entre Cidadão e Servidor a qualquer momento sem perder seu progresso.
            </p>
          </div>
        </div>

        {/* Stylized Pernambuco Silhouette Route SVG */}
        <div style={{ marginBottom: '1.1rem', overflowX: 'auto' }}>
          <svg
            viewBox="0 0 880 175"
            width="100%"
            style={{ minWidth: '520px', maxHeight: '175px', display: 'block' }}
            role="img"
            aria-label="Mapa estilizado de Pernambuco ligando Sertão (Petrolina), Agreste (Caruaru) e Capital (Recife e Olinda)"
          >
            <rect width="880" height="175" rx="14" fill="#f7f2e7" stroke="#dfd6c7" />
            {/* Silhueta abstrata acolhedora de Pernambuco (alongada Leste-Oeste) */}
            <path
              d="M42 115 C75 68, 175 48, 315 58 C445 66, 560 44, 710 52 C785 56, 825 78, 835 106 C820 132, 740 138, 635 130 C510 120, 390 136, 250 132 C145 128, 70 136, 42 115 Z"
              fill="#e9dfc9"
              stroke="#c9baa0"
              strokeWidth="2.5"
            />
            {/* Linha da jornada Sertão -> Agreste -> Capital */}
            <path
              d="M150 94 Q320 74 475 94 T755 90"
              stroke="#003b71"
              strokeWidth="3.5"
              strokeDasharray="8 6"
              fill="none"
            />

            {/* Sertão */}
            <g
              className="desk-hotspot"
              role="button"
              tabIndex={0}
              aria-label="Filtrar missões do Sertão (Petrolina)"
              onClick={() => setSelectedRegion('sertao')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedRegion('sertao');
                }
              }}
            >
              <circle
                cx="150"
                cy="94"
                r={selectedRegion === 'sertao' ? 22 : 17}
                fill="#b85d19"
                stroke="#ffffff"
                strokeWidth="3"
              />
              <text x="150" y="99" textAnchor="middle" fill="#ffffff" fontSize="14">☀️</text>
              <text x="150" y="136" textAnchor="middle" fill="#1a2433" fontSize="13" fontWeight="bold">
                Sertão • Petrolina
              </text>
              <text x="150" y="152" textAnchor="middle" fill="#5c6778" fontSize="11">
                GRE, Escola e Ouvidoria
              </text>
            </g>

            {/* Agreste */}
            <g
              className="desk-hotspot"
              role="button"
              tabIndex={0}
              aria-label="Filtrar missões do Agreste (Caruaru)"
              onClick={() => setSelectedRegion('agreste')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedRegion('agreste');
                }
              }}
            >
              <circle
                cx="475"
                cy="94"
                r={selectedRegion === 'agreste' ? 22 : 17}
                fill="#1b7a58"
                stroke="#ffffff"
                strokeWidth="3"
              />
              <text x="475" y="99" textAnchor="middle" fill="#ffffff" fontSize="14">🌵</text>
              <text x="475" y="136" textAnchor="middle" fill="#1a2433" fontSize="13" fontWeight="bold">
                Agreste • Caruaru
              </text>
              <text x="475" y="152" textAnchor="middle" fill="#5c6778" fontSize="11">
                UPA e Feira de Caruaru
              </text>
            </g>

            {/* Capital / RMR */}
            <g
              className="desk-hotspot"
              role="button"
              tabIndex={0}
              aria-label="Filtrar missões da Capital e RMR (Recife e Olinda)"
              onClick={() => setSelectedRegion('capital')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedRegion('capital');
                }
              }}
            >
              <circle
                cx="755"
                cy="90"
                r={selectedRegion === 'capital' ? 22 : 17}
                fill="#003b71"
                stroke="#ffffff"
                strokeWidth="3"
              />
              <text x="755" y="95" textAnchor="middle" fill="#ffffff" fontSize="14">🌊</text>
              <text x="755" y="134" textAnchor="middle" fill="#1a2433" fontSize="13" fontWeight="bold">
                Capital • Recife / RMR
              </text>
              <text x="755" y="150" textAnchor="middle" fill="#5c6778" fontSize="11">
                Expresso Cidadão e Secretarias
              </text>
            </g>
          </svg>
        </div>

        {/* Region Filter Tabs */}
        <div className="region-tabs" role="tablist" aria-label="Filtrar por região de Pernambuco">
          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === 'all'}
            className={`region-tab ${selectedRegion === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedRegion('all')}
          >
            Todas as Regiões ({roleMissions.length})
          </button>
          {REGIONS.map((region) => (
            <button
              key={region.id}
              type="button"
              role="tab"
              aria-selected={selectedRegion === region.id}
              className={`region-tab ${selectedRegion === region.id ? 'active' : ''}`}
              onClick={() => setSelectedRegion(region.id)}
            >
              {region.name}
            </button>
          ))}
        </div>

        {/* Mission Cards */}
        <div className="missions-grid">
          {visibleMissions.map((mission) => {
            const outcome = state.missionProgress[mission.id];
            const maxXp = mission.scenes.length * 40;
            return (
              <article key={mission.id} className="mission-card">
                <div className="mission-scene-banner">
                  <SceneArtwork theme={mission.sceneTheme} compact />
                </div>
                <div className="mission-body">
                  <div className="mission-meta">
                    <span className="tag tag-region">
                      {regionNameById[mission.regionId]}
                    </span>
                    {outcome ? (
                      <span className={`tag ${outcome.perfect ? 'tag-perfect' : 'tag-done'}`}>
                        {outcome.perfect ? '⭐ 100% Perfeito' : `✓ ${outcome.bestXp}/${maxXp} XP`}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>
                        ~{mission.estimatedMinutes} min • {maxXp} XP
                      </span>
                    )}
                  </div>
                  <h3 className="mission-title">{mission.title}</h3>
                  <p className="mission-desc">{mission.subtitle}</p>
                  <div className="mission-footer">
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      📍 {mission.locationName}
                    </span>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onStartMission(mission.id)}
                    >
                      {outcome ? 'Jogar novamente' : 'Iniciar missão'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Clean Desk Interactive Mini-Game Spotlight */}
      <section className="lab-spotlight" aria-labelledby="lab-desk-heading">
        <div style={{ maxWidth: '640px' }}>
          <span className="tag tag-perfect" style={{ marginBottom: '0.4rem' }}>
            🔍 Mini-Jogo Interativo • Para Cidadãos e Servidores
          </span>
          <h2 id="lab-desk-heading" className="section-title" style={{ marginTop: '0.2rem' }}>
            Laboratório Mesa Limpa — Olho de Lince no Balcão Público
          </h2>
          <p className="section-subtitle">
            Inspecione uma estação de atendimento público interativa e encontre 5 falhas reais de
            segurança e privacidade (senhas, tela desbloqueada, documentos sensíveis, USB e
            impressora).
          </p>
        </div>
        <div>
          <button type="button" className="btn btn-accent" onClick={onOpenCleanDesk}>
            {state.cleanDeskFoundIds.length === CLEAN_DESK_ITEMS.length
              ? '✓ Rejogar Mesa Limpa'
              : `Abrir Mesa Limpa (${state.cleanDeskFoundIds.length}/${CLEAN_DESK_ITEMS.length})`}
          </button>
        </div>
      </section>
    </div>
  );
};
