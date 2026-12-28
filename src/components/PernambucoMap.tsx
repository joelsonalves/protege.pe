import React, { useMemo, useState } from 'react';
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

const PAGE_SIZE = 12;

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
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const roleMissions = useMemo(
    () => missions.filter((m) => m.role === state.activeRole),
    [missions, state.activeRole]
  );

  const filteredMissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return roleMissions.filter((m) => {
      if (selectedRegion !== 'all' && m.regionId !== selectedRegion) return false;
      const isDone = Boolean(state.missionProgress[m.id]);
      if (statusFilter === 'done' && !isDone) return false;
      if (statusFilter === 'todo' && isDone) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        m.locationName.toLowerCase().includes(q) ||
        m.competencies.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [roleMissions, selectedRegion, statusFilter, searchQuery, state.missionProgress]);

  const displayedMissions = filteredMissions.slice(0, visibleCount);
  const regionNameById = useMemo(
    () => Object.fromEntries(REGIONS.map((r) => [r.id, r.name])),
    []
  );

  const handleSelectRegion = (region: RegionId | 'all') => {
    setSelectedRegion(region);
    setVisibleCount(PAGE_SIZE);
  };

  const handleRoleSwitch = (role: Role) => {
    onChangeRole(role);
    setVisibleCount(PAGE_SIZE);
  };

  const handleRandomMission = () => {
    const pool = filteredMissions.filter((m) => !state.missionProgress[m.id]);
    const list = pool.length > 0 ? pool : filteredMissions;
    if (list.length === 0) return;
    const picked = list[Math.floor(Math.random() * list.length)];
    onStartMission(picked.id);
  };

  const cidadaoTotal = useMemo(
    () => missions.filter((m) => m.role === 'cidadao').length,
    [missions]
  );
  const servidorTotal = useMemo(
    () => missions.filter((m) => m.role === 'servidor').length,
    [missions]
  );

  return (
    <div className="container">
      {/* Hero estilo aventura Interland */}
      <section className="hero-card" aria-labelledby="hero-heading">
        <div className="hero-grid">
          <div>
            <span className="hero-eyebrow">
              🛡️ {missions.length} Missões 100% Únicas ({missions.length * 3} desafios) • Salvo só no seu navegador
            </span>
            <h1 id="hero-heading" className="hero-title">
              Viaje por Pernambuco e vire craque em Privacidade e Transparência!
            </h1>
            <p className="hero-desc">
              Aprenda LGPD, LAI e segurança digital de um jeito leve e divertido. Cada desafio é
              único, com 4 opções embaralhadas e pontuação real (acertos somam XP, erros descontam).
            </p>

            <div className="role-switcher" role="group" aria-label="Escolha seu papel na aventura">
              <button
                type="button"
                className={`role-btn ${state.activeRole === 'cidadao' ? 'active' : ''}`}
                aria-pressed={state.activeRole === 'cidadao'}
                onClick={() => handleRoleSwitch('cidadao')}
              >
                🙋 Sou Cidadão(ã) ({cidadaoTotal})
              </button>
              <button
                type="button"
                className={`role-btn ${state.activeRole === 'servidor' ? 'active' : ''}`}
                aria-pressed={state.activeRole === 'servidor'}
                onClick={() => handleRoleSwitch('servidor')}
              >
                🏛️ Sou Servidor(a) de PE ({servidorTotal})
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
              <span className="level-xp">{progress.totalXp} XP</span>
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
                Concluídas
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
              Mostrando{' '}
              <strong>
                {filteredMissions.length} de {roleMissions.length} missões
              </strong>{' '}
              na trilha de{' '}
              <strong>
                {state.activeRole === 'cidadao' ? 'Cidadão Pernambucano' : 'Servidor Público de PE'}
              </strong>
              .
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-accent btn-sm" onClick={handleRandomMission}>
              🎲 Missão Surpresa
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenSources}>
              📚 Fontes Consultadas
            </button>
          </div>
        </div>

        <div className="worlds-grid" role="tablist" aria-label="Filtrar destinos por região de Pernambuco">
          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === 'all'}
            className={`world-pill-card world-all ${selectedRegion === 'all' ? 'active' : ''}`}
            onClick={() => handleSelectRegion('all')}
          >
            <span className="world-title">🗺️ Todo Pernambuco</span>
            <span className="world-sub">{roleMissions.length} missões neste papel</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === 'capital'}
            className={`world-pill-card world-capital ${selectedRegion === 'capital' ? 'active' : ''}`}
            onClick={() => handleSelectRegion('capital')}
          >
            <span className="world-title">🌊 Litoral & RMR</span>
            <span className="world-sub">Recife, Olinda, Jaboatão, Ipojuca...</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === 'agreste'}
            className={`world-pill-card world-agreste ${selectedRegion === 'agreste' ? 'active' : ''}`}
            onClick={() => handleSelectRegion('agreste')}
          >
            <span className="world-title">🌵 Agreste</span>
            <span className="world-sub">Caruaru, Garanhuns, Gravatá...</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === 'sertao'}
            className={`world-pill-card world-sertao ${selectedRegion === 'sertao' ? 'active' : ''}`}
            onClick={() => handleSelectRegion('sertao')}
          >
            <span className="world-title">☀️ Sertão</span>
            <span className="world-sub">Petrolina, Serra Talhada, Arcoverde...</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === 'estadual'}
            className={`world-pill-card world-estadual ${selectedRegion === 'estadual' ? 'active' : ''}`}
            onClick={() => handleSelectRegion('estadual')}
          >
            <span className="world-title">⚡ Estadual & Noronha</span>
            <span className="world-sub">Laboratórios, Mata Sul e Noronha</span>
          </button>
        </div>

        {/* Busca e Filtro de Status para navegar com facilidade pelas 200 missões */}
        <div className="glossary-controls" style={{ marginBottom: '1.25rem' }}>
          <input
            type="search"
            className="search-input"
            placeholder="Buscar por cidade, órgão ou assunto (ex.: Olinda, Caruaru, Petrolina, UPA, WhatsApp, SEI-PE)..."
            aria-label="Buscar missões por cidade, órgão ou tema"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
          />
          <div className="region-tabs" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className={`region-tab ${statusFilter === 'all' ? 'active' : ''}`}
              onClick={() => {
                setStatusFilter('all');
                setVisibleCount(PAGE_SIZE);
              }}
            >
              Todas
            </button>
            <button
              type="button"
              className={`region-tab ${statusFilter === 'todo' ? 'active' : ''}`}
              onClick={() => {
                setStatusFilter('todo');
                setVisibleCount(PAGE_SIZE);
              }}
            >
              Não jogadas
            </button>
            <button
              type="button"
              className={`region-tab ${statusFilter === 'done' ? 'active' : ''}`}
              onClick={() => {
                setStatusFilter('done');
                setVisibleCount(PAGE_SIZE);
              }}
            >
              Concluídas
            </button>
          </div>
        </div>

        {/* Cards de Missões com Imagens Realistas */}
        <div className="missions-grid">
          {displayedMissions.map((mission) => {
            const outcome = state.missionProgress[mission.id];
            const maxXp = mission.scenes.length * 40;
            return (
              <article key={mission.id} className="mission-card">
                <div className="mission-scene-banner">
                  <SceneArtwork theme={mission.sceneTheme} compact />
                  <span className="scene-badge-float">{regionNameById[mission.regionId]}</span>
                  {outcome && (
                    <span
                      className="scene-stars-float"
                      aria-label={`Desempenho: ${outcome.bestXp} de ${maxXp} XP`}
                    >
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
                    <span
                      style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}
                    >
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

        {displayedMissions.length === 0 && (
          <div className="panel-card" style={{ textAlign: 'center', marginTop: '1rem' }}>
            Nenhuma missão encontrada com esse filtro. Tente limpar a busca ou escolher outra
            região!
          </div>
        )}

        {/* Paginação / Carregar mais */}
        {visibleCount < filteredMissions.length && (
          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            >
              Mostrar mais missões ({displayedMissions.length} de {filteredMissions.length}) ↓
            </button>
          </div>
        )}
      </section>

      {/* Mini-Jogo Interativo Mesa Limpa */}
      <section className="lab-spotlight" aria-labelledby="lab-desk-heading">
        <div style={{ maxWidth: '660px' }}>
          <span className="tag tag-perfect" style={{ marginBottom: '0.45rem' }}>
            🔍 Desafio Visual • Para Cidadãos e Servidores
          </span>
          <h2 id="lab-desk-heading" className="section-title" style={{ marginTop: '0.2rem' }}>
            Jogo Dinâmico da Mesa Limpa: vistorie órgãos de Pernambuco!
          </h2>
          <p className="section-subtitle">
            Cada rodada sorteia um órgão diferente de PE com 4 descuidos reais + 2 itens seguros.
            Jogue quantas rodadas quiser e colecione todos os {CLEAN_DESK_ITEMS.length} tipos de
            risco!
          </p>
        </div>
        <div>
          <button type="button" className="btn btn-accent" onClick={onOpenCleanDesk}>
            🔄 Jogar Mesa Limpa ({state.cleanDeskFoundIds.length}/{CLEAN_DESK_ITEMS.length} riscos) →
          </button>
        </div>
      </section>
    </div>
  );
};
