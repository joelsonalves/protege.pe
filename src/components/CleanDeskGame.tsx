import React, { useState } from 'react';
import { CLEAN_DESK_ITEMS, CLEAN_DESK_XP_PER_ITEM } from '../data/cleanDesk';
import { CleanDeskItem } from '../types/game';

interface CleanDeskGameProps {
  foundIds: string[];
  onFindItem: (itemId: string, mistakesMade: number) => void;
  onBackToMap: () => void;
  onOpenGlossaryTopic: (topicId: string) => void;
}

export const CleanDeskGame: React.FC<CleanDeskGameProps> = ({
  foundIds,
  onFindItem,
  onBackToMap,
  onOpenGlossaryTopic,
}) => {
  const [activeItem, setActiveItem] = useState<CleanDeskItem | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [distractorMsg, setDistractorMsg] = useState<string | null>(null);

  const handleSelectVulnerability = (item: CleanDeskItem) => {
    setDistractorMsg(null);
    setActiveItem(item);
    if (!foundIds.includes(item.id)) {
      onFindItem(item.id, mistakes);
    }
  };

  const handleSafeItemClick = (label: string) => {
    setMistakes((prev) => prev + 1);
    setDistractorMsg(
      `"${label}" é um item seguro na estação de trabalho! Procure objetos com dados pessoais expostos, senhas visíveis ou dispositivos suspeitos.`
    );
  };

  const allFound = foundIds.length === CLEAN_DESK_ITEMS.length;

  return (
    <div className="container">
      <div className="player-topbar">
        <button type="button" className="btn btn-secondary btn-sm" onClick={onBackToMap}>
          ← Voltar ao Mapa
        </button>
        <span className="xp-pill">
          🔍 Encontrados: {foundIds.length} / {CLEAN_DESK_ITEMS.length} (+{CLEAN_DESK_XP_PER_ITEM} XP cada)
        </span>
      </div>

      <div className="section-header">
        <div>
          <h1 className="section-title">Laboratório Mesa Limpa — Olho de Lince</h1>
          <p className="section-subtitle">
            Você está fazendo uma vistoria rápida em um balcão de atendimento público em Pernambuco.
            Clique nos <strong>5 riscos de segurança e privacidade</strong> na cena (ou use a lista
            acessível por teclado ao lado).
          </p>
        </div>
      </div>

      {allFound && (
        <div className="feedback-box ideal" style={{ marginBottom: '1.25rem', marginTop: 0 }}>
          <strong>🎉 Excelente vistoria!</strong> Você identificou e corrigiu todas as 5 falhas de
          Mesa Limpa e desbloqueou a insígnia <strong>Olho de Lince</strong>!
        </div>
      )}

      {distractorMsg && (
        <div className="feedback-box partial" style={{ marginBottom: '1rem', marginTop: 0 }} role="status">
          {distractorMsg}
        </div>
      )}

      <div className="desk-layout">
        {/* Interactive SVG Desk Scene */}
        <div className="desk-svg-card">
          <svg
            viewBox="0 0 800 460"
            width="100%"
            role="img"
            aria-label="Mesa de atendimento público com computador, documentos, impressora, caneca de café e itens de segurança"
          >
            {/* Parede e janela do órgão público */}
            <rect width="800" height="460" rx="12" fill="#efe9dc" />
            <rect x="28" y="24" width="160" height="110" rx="6" fill="#9bd0ec" stroke="#b9a88c" strokeWidth="4" />
            <line x1="108" y1="24" x2="108" y2="134" stroke="#b9a88c" strokeWidth="3" />
            <line x1="28" y1="79" x2="188" y2="79" stroke="#b9a88c" strokeWidth="3" />
            {/* Tampo da mesa */}
            <rect x="16" y="220" width="768" height="224" rx="10" fill="#c89f72" stroke="#8f6b43" strokeWidth="3" />

            {/* Item seguro (Distrator): Caneca de café */}
            <g
              className="desk-hotspot"
              role="button"
              tabIndex={0}
              aria-label="Caneca de café sobre a mesa"
              onClick={() => handleSafeItemClick('Caneca de café')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSafeItemClick('Caneca de café');
                }
              }}
            >
              <rect x="498" y="205" width="44" height="48" rx="6" fill="#003b71" />
              <path d="M542 216 Q556 229 542 242" stroke="#003b71" strokeWidth="5" fill="none" />
              <text x="520" y="234" textAnchor="middle" fill="#ffd166" fontSize="11" fontWeight="bold">PE</text>
            </g>

            {/* Monitor Base */}
            <rect x="225" y="68" width="210" height="142" rx="10" fill="#233042" />
            <rect x="315" y="210" width="30" height="28" fill="#3a4a61" />
            <rect x="280" y="236" width="100" height="10" rx="4" fill="#233042" />

            {/* 1. Tela Desbloqueada */}
            {(() => {
              const item = CLEAN_DESK_ITEMS.find((i) => i.id === 'tela-desbloqueada')!;
              const solved = foundIds.includes(item.id);
              return (
                <g
                  className="desk-hotspot"
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.title}${solved ? ' (já corrigido)' : ''}`}
                  onClick={() => handleSelectVulnerability(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectVulnerability(item);
                    }
                  }}
                >
                  <rect
                    x={item.x}
                    y={item.y}
                    width={item.width}
                    height={item.height}
                    rx="4"
                    fill={solved ? '#166534' : '#e6f2fc'}
                    stroke={solved ? '#86efac' : '#c8432e'}
                    strokeWidth="2.5"
                  />
                  {solved ? (
                    <>
                      <text x="320" y="130" textAnchor="middle" fill="#ffffff" fontSize="22">🔒</text>
                      <text x="320" y="156" textAnchor="middle" fill="#dcfce7" fontSize="12" fontWeight="bold">
                        Tela Bloqueada
                      </text>
                    </>
                  ) : (
                    <>
                      <text x="245" y="98" fill="#003b71" fontSize="10" fontWeight="bold">CADASTRO CIDADÃOS</text>
                      <text x="245" y="118" fill="#1a2433" fontSize="9">Maria S. — CPF 123.456...</text>
                      <text x="245" y="134" fill="#1a2433" fontSize="9">João P. — CPF 987.654...</text>
                      <text x="245" y="150" fill="#1a2433" fontSize="9">Tel: (81) 99999-0000</text>
                      <text x="245" y="176" fill="#c8432e" fontSize="9" fontWeight="bold">Sessão aberta!</text>
                    </>
                  )}
                </g>
              );
            })()}

            {/* 2. Post-it com senha */}
            {(() => {
              const item = CLEAN_DESK_ITEMS.find((i) => i.id === 'postit-senha')!;
              const solved = foundIds.includes(item.id);
              return (
                <g
                  className="desk-hotspot"
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.title}${solved ? ' (já corrigido)' : ''}`}
                  onClick={() => handleSelectVulnerability(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectVulnerability(item);
                    }
                  }}
                >
                  <rect
                    x={item.x}
                    y={item.y}
                    width={item.width}
                    height={item.height}
                    rx="3"
                    fill={solved ? '#dcfce7' : '#fde047'}
                    stroke={solved ? '#166534' : '#a16207'}
                    strokeWidth="2"
                  />
                  {solved ? (
                    <text x="444" y="152" textAnchor="middle" fill="#166534" fontSize="18" fontWeight="bold">✓</text>
                  ) : (
                    <>
                      <text x="444" y="140" textAnchor="middle" fill="#713f12" fontSize="9" fontWeight="bold">SENHA:</text>
                      <text x="444" y="156" textAnchor="middle" fill="#713f12" fontSize="9">Pe@2026</text>
                    </>
                  )}
                </g>
              );
            })()}

            {/* Teclado decorativo */}
            <rect x="248" y="274" width="190" height="58" rx="6" fill="#334155" />
            <rect x="260" y="286" width="166" height="34" rx="3" fill="#475569" />

            {/* 3. Pasta aberta com RG/CPF e laudo */}
            {(() => {
              const item = CLEAN_DESK_ITEMS.find((i) => i.id === 'dossie-cpf')!;
              const solved = foundIds.includes(item.id);
              return (
                <g
                  className="desk-hotspot"
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.title}${solved ? ' (já corrigido)' : ''}`}
                  onClick={() => handleSelectVulnerability(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectVulnerability(item);
                    }
                  }}
                >
                  <rect
                    x={item.x}
                    y={item.y}
                    width={item.width}
                    height={item.height}
                    rx="6"
                    fill={solved ? '#dcfce7' : '#fffdf7'}
                    stroke={solved ? '#166534' : '#c8432e'}
                    strokeWidth="2.5"
                  />
                  {solved ? (
                    <text x="141" y="328" textAnchor="middle" fill="#166534" fontSize="13" fontWeight="bold">
                      ✓ Pasta Guardada
                    </text>
                  ) : (
                    <>
                      <rect x="68" y="280" width="60" height="14" rx="2" fill="#c8432e" />
                      <text x="72" y="291" fill="#ffffff" fontSize="8" fontWeight="bold">LAUDO / CPF</text>
                      <line x1="68" y1="308" x2="210" y2="308" stroke="#94a3b8" strokeWidth="3" />
                      <line x1="68" y1="324" x2="195" y2="324" stroke="#94a3b8" strokeWidth="3" />
                      <line x1="68" y1="340" x2="178" y2="340" stroke="#94a3b8" strokeWidth="3" />
                      <text x="68" y="365" fill="#991b1b" fontSize="9" fontWeight="bold">Aberto no balcão!</text>
                    </>
                  )}
                </g>
              );
            })()}

            {/* 4. Pen drive desconhecido */}
            {(() => {
              const item = CLEAN_DESK_ITEMS.find((i) => i.id === 'pendrive-achado')!;
              const solved = foundIds.includes(item.id);
              return (
                <g
                  className="desk-hotspot"
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.title}${solved ? ' (já corrigido)' : ''}`}
                  onClick={() => handleSelectVulnerability(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectVulnerability(item);
                    }
                  }}
                >
                  <rect
                    x={item.x}
                    y={item.y}
                    width={item.width}
                    height={item.height}
                    rx="8"
                    fill={solved ? '#dcfce7' : '#fef2f2'}
                    stroke={solved ? '#166534' : '#c8432e'}
                    strokeWidth="2.5"
                  />
                  {solved ? (
                    <text x="518" y="325" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="bold">
                      ✓ Removido
                    </text>
                  ) : (
                    <>
                      <rect x="486" y="308" width="44" height="22" rx="4" fill="#c8432e" />
                      <rect x="530" y="313" width="16" height="12" rx="2" fill="#94a3b8" />
                      <text x="518" y="343" textAnchor="middle" fill="#991b1b" fontSize="9" fontWeight="bold">
                        USB estranho
                      </text>
                    </>
                  )}
                </g>
              );
            })()}

            {/* 5. Impressora com folhas abandonadas */}
            {(() => {
              const item = CLEAN_DESK_ITEMS.find((i) => i.id === 'impressora-folhas')!;
              const solved = foundIds.includes(item.id);
              return (
                <g
                  className="desk-hotspot"
                  role="button"
                  tabIndex={0}
                  aria-label={`${item.title}${solved ? ' (já corrigido)' : ''}`}
                  onClick={() => handleSelectVulnerability(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectVulnerability(item);
                    }
                  }}
                >
                  <rect
                    x={item.x}
                    y={item.y + 38}
                    width={item.width}
                    height={76}
                    rx="8"
                    fill="#475569"
                    stroke={solved ? '#166534' : '#c8432e'}
                    strokeWidth="2.5"
                  />
                  <rect
                    x={item.x + 24}
                    y={item.y}
                    width={98}
                    height={52}
                    rx="3"
                    fill={solved ? '#dcfce7' : '#ffffff'}
                    stroke="#94a3b8"
                    strokeWidth="2"
                  />
                  {solved ? (
                    <text x={item.x + 73} y={item.y + 32} textAnchor="middle" fill="#166534" fontSize="11" fontWeight="bold">
                      ✓ Recolhido
                    </text>
                  ) : (
                    <>
                      <text x={item.x + 73} y={item.y + 20} textAnchor="middle" fill="#991b1b" fontSize="9" fontWeight="bold">
                        LISTA DE CPFs
                      </text>
                      <line x1={item.x + 36} y1={item.y + 30} x2={item.x + 110} y2={item.y + 30} stroke="#cbd5e1" strokeWidth="3" />
                      <line x1={item.x + 36} y1={item.y + 40} x2={item.x + 100} y2={item.y + 40} stroke="#cbd5e1" strokeWidth="3" />
                    </>
                  )}
                  <text x={item.x + 73} y={item.y + 84} textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
                    IMPRESSORA
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>

        {/* Side Inspection Panel + Accessible Keyboard List */}
        <div className="panel-card">
          <h2 className="section-title" style={{ fontSize: '1.15rem', marginBottom: '0.65rem' }}>
            Relatório da Vistoria
          </h2>

          {activeItem ? (
            <div className="feedback-box ideal" style={{ marginTop: 0, marginBottom: '1rem' }} role="status">
              <div style={{ fontWeight: 700, marginBottom: '0.3rem' }}>✓ {activeItem.title}</div>
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.9rem' }}>
                <strong>Risco:</strong> {activeItem.riskDescription}
              </p>
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.9rem' }}>
                <strong>Como corrigir:</strong> {activeItem.fixAction}
              </p>
              <p style={{ margin: '0 0 0.65rem', fontSize: '0.82rem' }}>
                <strong>Base legal:</strong> {activeItem.legalBasis}
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onOpenGlossaryTopic(activeItem.glossaryTopicId)}
              >
                Ver no Guia de Bolso →
              </button>
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 0 }}>
              Clique em um ponto de risco na mesa ao lado (ou selecione um item da lista abaixo)
              para inspecionar e corrigir a vulnerabilidade.
            </p>
          )}

          <h3 style={{ fontSize: '0.92rem', margin: '0.75rem 0 0.5rem', color: 'var(--pe-blue-dark)' }}>
            Lista acessível de pontos na mesa:
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {CLEAN_DESK_ITEMS.map((item) => {
              const solved = foundIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{
                    justifyContent: 'space-between',
                    background: solved ? 'var(--status-ideal-bg)' : undefined,
                    borderColor: solved ? '#86efac' : undefined,
                  }}
                  onClick={() => handleSelectVulnerability(item)}
                >
                  <span>{solved ? `✓ ${item.shortLabel}` : `• Inspecionar: ${item.shortLabel}`}</span>
                  <span>{solved ? '+25 XP' : 'Abrir'}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
