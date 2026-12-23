import React, { useState } from 'react';
import {
  CLEAN_DESK_ITEMS,
  CLEAN_DESK_OFFICES,
  CLEAN_DESK_RISKS_PER_ROUND,
  CLEAN_DESK_SAFE_ITEMS,
  CLEAN_DESK_XP_PER_ITEM,
  CleanDeskOffice,
  CleanDeskSafeItem,
  DESK_SLOTS,
  DeskSlot,
} from '../data/cleanDesk';
import { CleanDeskItem } from '../types/game';
import mesaLimpaBg from '../assets/images/mesa-limpa-bg.jpg';

interface CleanDeskGameProps {
  foundIds: string[];
  onFindItem: (itemId: string, mistakesMade: number) => void;
  onBackToMap: () => void;
  onOpenGlossaryTopic: (topicId: string) => void;
}

type DeskCard =
  | { kind: 'risk'; item: CleanDeskItem; slot: DeskSlot }
  | { kind: 'safe'; item: CleanDeskSafeItem; slot: DeskSlot };

interface RoundState {
  roundNumber: number;
  office: CleanDeskOffice;
  cards: DeskCard[];
  foundInRound: string[];
  mistakesInRound: number;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createDynamicRound(
  roundNumber: number,
  discoveredIds: string[],
  previousOfficeId?: string
): RoundState {
  const officePool = CLEAN_DESK_OFFICES.filter((o) => o.id !== previousOfficeId);
  const office = officePool[Math.floor(Math.random() * officePool.length)] ?? CLEAN_DESK_OFFICES[0];

  // Prioriza riscos que o usuário ainda não descobriu para deixar cada rodada nova e educativa
  const undiscovered = shuffle(CLEAN_DESK_ITEMS.filter((i) => !discoveredIds.includes(i.id)));
  const alreadyDiscovered = shuffle(CLEAN_DESK_ITEMS.filter((i) => discoveredIds.includes(i.id)));
  const pickedRisks = [...undiscovered, ...alreadyDiscovered].slice(0, CLEAN_DESK_RISKS_PER_ROUND);

  const pickedSafe = shuffle(CLEAN_DESK_SAFE_ITEMS).slice(0, DESK_SLOTS.length - pickedRisks.length);

  const combined: Array<
    { kind: 'risk'; item: CleanDeskItem } | { kind: 'safe'; item: CleanDeskSafeItem }
  > = shuffle([
    ...pickedRisks.map((item) => ({ kind: 'risk' as const, item })),
    ...pickedSafe.map((item) => ({ kind: 'safe' as const, item })),
  ]);

  const cards: DeskCard[] = combined.map((entry, idx) => ({
    ...entry,
    slot: DESK_SLOTS[idx],
  }));

  return {
    roundNumber,
    office,
    cards,
    foundInRound: [],
    mistakesInRound: 0,
  };
}

export const CleanDeskGame: React.FC<CleanDeskGameProps> = ({
  foundIds,
  onFindItem,
  onBackToMap,
  onOpenGlossaryTopic,
}) => {
  const [round, setRound] = useState<RoundState>(() => createDynamicRound(1, foundIds));
  const [activeItem, setActiveItem] = useState<CleanDeskItem | null>(null);
  const [safeNotice, setSafeNotice] = useState<string | null>(null);

  const handleSelectRisk = (item: CleanDeskItem) => {
    setSafeNotice(null);
    setActiveItem(item);

    if (!round.foundInRound.includes(item.id)) {
      setRound((prev) => ({
        ...prev,
        foundInRound: [...prev.foundInRound, item.id],
      }));
    }

    if (!foundIds.includes(item.id)) {
      onFindItem(item.id, round.mistakesInRound);
    }
  };

  const handleSelectSafe = (safe: CleanDeskSafeItem) => {
    setRound((prev) => ({ ...prev, mistakesInRound: prev.mistakesInRound + 1 }));
    setSafeNotice(
      `"${safe.label}" está tudo certo! Continue procurando itens com dados pessoais expostos, senhas à vista ou dispositivos suspeitos.`
    );
  };

  const handleNewRound = () => {
    setActiveItem(null);
    setSafeNotice(null);
    setRound((prev) => createDynamicRound(prev.roundNumber + 1, foundIds, prev.office.id));
  };

  const roundComplete = round.foundInRound.length === CLEAN_DESK_RISKS_PER_ROUND;
  const allCatalogDiscovered = foundIds.length === CLEAN_DESK_ITEMS.length;

  return (
    <div className="container">
      <div className="player-topbar">
        <button type="button" className="btn btn-secondary btn-sm" onClick={onBackToMap}>
          ← Voltar ao Mapa
        </button>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span className="role-chip">
            🏛️ Rodada #{round.roundNumber}: {round.office.name} ({round.office.city})
          </span>
          <span className="xp-pill">
            📚 Coleção: {foundIds.length}/{CLEAN_DESK_ITEMS.length} riscos descobertos
          </span>
        </div>
      </div>

      <div className="section-header">
        <div>
          <h1 className="section-title">Jogo Dinâmico da Mesa Limpa — Olho de Lince</h1>
          <p className="section-subtitle">
            Cada rodada sorteia um <strong>órgão diferente de Pernambuco</strong> e mistura{' '}
            <strong>4 riscos reais + 2 itens seguros</strong>. Ache os 4 descuidos desta mesa e
            clique em <strong>Nova Vistoria</strong> para jogar quantas vezes quiser!
          </p>
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={handleNewRound}>
          🔄 Nova Vistoria (Sortear Órgão)
        </button>
      </div>

      {roundComplete && (
        <div className="feedback-box ideal" style={{ marginBottom: '1.25rem', marginTop: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <strong>
                🎉 Vistoria concluída em {round.office.city}!{' '}
                {round.mistakesInRound === 0
                  ? 'Precisão perfeita (0 alarmes falsos)!'
                  : `Você achou todos os ${CLEAN_DESK_RISKS_PER_ROUND} riscos!`}
              </strong>
              <div style={{ fontSize: '0.9rem', marginTop: '0.2rem' }}>
                {allCatalogDiscovered
                  ? 'Incrível! Você já descobriu todos os 12 tipos de risco da coleção Mesa Limpa — pode continuar treinando em novas rodadas!'
                  : `Você já descobriu ${foundIds.length} de ${CLEAN_DESK_ITEMS.length} riscos diferentes (+${CLEAN_DESK_XP_PER_ITEM} XP por risco inédito).`}
              </div>
            </div>
            <button type="button" className="btn btn-accent" onClick={handleNewRound}>
              🔄 Próxima Vistoria →
            </button>
          </div>
        </div>
      )}

      {safeNotice && (
        <div className="feedback-box partial" style={{ marginBottom: '1rem', marginTop: 0 }} role="status">
          {safeNotice}
        </div>
      )}

      <div className="desk-layout">
        {/* Cena Realista + 6 Cartões Interativos Sorteados sobre o Balcão */}
        <div className="desk-svg-card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.75rem',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: 'var(--pe-blue-dark)',
            }}
          >
            <span>
              📍 {round.office.name} • {round.office.city}
            </span>
            <span>
              Encontrados nesta rodada: {round.foundInRound.length}/{CLEAN_DESK_RISKS_PER_ROUND}
            </span>
          </div>

          <svg
            viewBox="0 0 800 440"
            width="100%"
            style={{ borderRadius: '14px', display: 'block' }}
            role="img"
            aria-label={`Mesa de atendimento em ${round.office.name}, ${round.office.city}, com 6 itens interativos para inspecionar`}
          >
            <image
              href={mesaLimpaBg}
              x="0"
              y="0"
              width="800"
              height="440"
              preserveAspectRatio="xMidYMid slice"
            />
            <rect width="800" height="440" fill="rgba(12, 29, 54, 0.28)" />

            {round.cards.map((card) => {
              const { x, y, width, height } = card.slot;

              if (card.kind === 'safe') {
                return (
                  <g
                    key={card.item.id}
                    className="desk-hotspot"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspecionar item: ${card.item.label}`}
                    onClick={() => handleSelectSafe(card.item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectSafe(card.item);
                      }
                    }}
                  >
                    <rect
                      x={x}
                      y={y}
                      width={width}
                      height={height}
                      rx="14"
                      fill="rgba(255, 255, 255, 0.94)"
                      stroke="#1459b3"
                      strokeWidth="2.5"
                    />
                    <text x={x + width / 2} y={y + 48} textAnchor="middle" fontSize="30">
                      {card.item.icon}
                    </text>
                    <text
                      x={x + width / 2}
                      y={y + 84}
                      textAnchor="middle"
                      fill="#17263c"
                      fontSize="12.5"
                      fontWeight="bold"
                      fontFamily="system-ui, sans-serif"
                    >
                      {card.item.label}
                    </text>
                    <text
                      x={x + width / 2}
                      y={y + 104}
                      textAnchor="middle"
                      fill="#5b6e87"
                      fontSize="10.5"
                      fontFamily="system-ui, sans-serif"
                    >
                      Clique para conferir
                    </text>
                  </g>
                );
              }

              const solved = round.foundInRound.includes(card.item.id);
              return (
                <g
                  key={card.item.id}
                  className="desk-hotspot"
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspecionar item: ${card.item.shortLabel}${solved ? ' (corrigido)' : ''}`}
                  onClick={() => handleSelectRisk(card.item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectRisk(card.item);
                    }
                  }}
                >
                  <rect
                    x={x}
                    y={y}
                    width={width}
                    height={height}
                    rx="14"
                    fill={solved ? '#dcfce9' : 'rgba(255, 255, 255, 0.95)'}
                    stroke={solved ? '#0f7a49' : '#e54d38'}
                    strokeWidth="3"
                  />
                  {solved ? (
                    <>
                      <text x={x + width / 2} y={y + 46} textAnchor="middle" fontSize="26">
                        ✅
                      </text>
                      <text
                        x={x + width / 2}
                        y={y + 78}
                        textAnchor="middle"
                        fill="#0f7a49"
                        fontSize="12"
                        fontWeight="bold"
                        fontFamily="system-ui, sans-serif"
                      >
                        Risco Corrigido!
                      </text>
                      <text
                        x={x + width / 2}
                        y={y + 98}
                        textAnchor="middle"
                        fill="#065f46"
                        fontSize="10.5"
                        fontFamily="system-ui, sans-serif"
                      >
                        {card.item.shortLabel.slice(0, 26)}
                      </text>
                    </>
                  ) : (
                    <>
                      <rect
                        x={x + 12}
                        y={y + 12}
                        width={width - 24}
                        height="22"
                        rx="11"
                        fill="#fff4e6"
                      />
                      <text
                        x={x + width / 2}
                        y={y + 27}
                        textAnchor="middle"
                        fill="#b45309"
                        fontSize="10"
                        fontWeight="bold"
                        fontFamily="system-ui, sans-serif"
                      >
                        ITEM SOBRE A MESA
                      </text>
                      <text
                        x={x + width / 2}
                        y={y + 68}
                        textAnchor="middle"
                        fill="#17263c"
                        fontSize="12.5"
                        fontWeight="bold"
                        fontFamily="system-ui, sans-serif"
                      >
                        {card.item.shortLabel}
                      </text>
                      <text
                        x={x + width / 2}
                        y={y + 98}
                        textAnchor="middle"
                        fill="#5b6e87"
                        fontSize="10.5"
                        fontFamily="system-ui, sans-serif"
                      >
                        Clique para inspecionar
                      </text>
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Painel de Explicação + Lista Acessível */}
        <div className="panel-card">
          <h2 className="section-title" style={{ fontSize: '1.15rem', marginBottom: '0.65rem' }}>
            Relatório desta Vistoria
          </h2>

          {activeItem ? (
            <div className="feedback-box ideal" style={{ marginTop: 0, marginBottom: '1rem' }} role="status">
              <div style={{ fontWeight: 800, marginBottom: '0.35rem' }}>✓ {activeItem.title}</div>
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.92rem' }}>
                <strong>Por que é perigoso?</strong> {activeItem.riskDescription}
              </p>
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.92rem' }}>
                <strong>Como resolver:</strong> {activeItem.fixAction}
              </p>
              <p style={{ margin: '0 0 0.65rem', fontSize: '0.82rem' }}>
                <strong>Fonte legal:</strong> {activeItem.legalBasis}
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onOpenGlossaryTopic(activeItem.glossaryTopicId)}
              >
                Ler mais no Guia de Bolso →
              </button>
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', marginTop: 0 }}>
              Clique nos cartões sobre a mesa para separar o que é <strong>item seguro</strong> do
              que é <strong>descuido de LGPD/Segurança</strong>. Cada risco inédito descoberto vale{' '}
              <strong>+{CLEAN_DESK_XP_PER_ITEM} XP</strong>!
            </p>
          )}

          <h3 style={{ fontSize: '0.92rem', margin: '0.75rem 0 0.5rem', color: 'var(--pe-blue-dark)' }}>
            Itens desta rodada (acessível por teclado):
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {round.cards.map((card) => {
              if (card.kind === 'safe') {
                return (
                  <button
                    key={card.item.id}
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ justifyContent: 'space-between' }}
                    onClick={() => handleSelectSafe(card.item)}
                  >
                    <span>
                      {card.item.icon} {card.item.label}
                    </span>
                    <span>Conferir</span>
                  </button>
                );
              }
              const solved = round.foundInRound.includes(card.item.id);
              return (
                <button
                  key={card.item.id}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{
                    justifyContent: 'space-between',
                    background: solved ? 'var(--status-ideal-bg)' : undefined,
                    borderColor: solved ? '#6ee7b7' : undefined,
                  }}
                  onClick={() => handleSelectRisk(card.item)}
                >
                  <span>{solved ? `✓ ${card.item.shortLabel}` : card.item.shortLabel}</span>
                  <span>{solved ? 'Corrigido' : 'Conferir'}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
