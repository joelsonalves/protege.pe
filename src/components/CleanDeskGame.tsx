import React, { useState } from 'react';
import { CLEAN_DESK_ITEMS, CLEAN_DESK_XP_PER_ITEM } from '../data/cleanDesk';
import { CleanDeskItem } from '../types/game';
import mesaLimpaBg from '../assets/images/mesa-limpa-bg.jpg';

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
      `"${label}" está tudo certo por aqui! Procure itens com senhas visíveis, tela aberta, documentos com CPF à vista ou pen drive desconhecido.`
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
          <h1 className="section-title">Jogo da Mesa Limpa — Olho de Lince</h1>
          <p className="section-subtitle">
            Você entrou em um balcão de atendimento público em Pernambuco. Clique nos{' '}
            <strong>5 descuidos de segurança e privacidade</strong> na mesa (ou escolha na lista
            acessível ao lado).
          </p>
        </div>
      </div>

      {allFound && (
        <div className="feedback-box ideal" style={{ marginBottom: '1.25rem', marginTop: 0 }}>
          <strong>🎉 Mandou muito bem!</strong> Você achou e corrigiu todos os 5 descuidos da Mesa
          Limpa e ganhou a insígnia <strong>Olho de Lince</strong>!
        </div>
      )}

      {distractorMsg && (
        <div className="feedback-box partial" style={{ marginBottom: '1rem', marginTop: 0 }} role="status">
          {distractorMsg}
        </div>
      )}

      <div className="desk-layout">
        {/* Cena Realista + Pontos Interativos Clicáveis */}
        <div className="desk-svg-card">
          <svg
            viewBox="0 0 800 460"
            width="100%"
            style={{ borderRadius: '14px', display: 'block' }}
            role="img"
            aria-label="Mesa de atendimento público realista em Pernambuco com computador, documentos, impressora, caneca de café e pontos interativos de segurança"
          >
            {/* Imagem realista de fundo do escritório ensolarado em PE */}
            <image
              href={mesaLimpaBg}
              x="0"
              y="0"
              width="800"
              height="460"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Leve película para contraste nítido dos itens interativos */}
            <rect width="800" height="460" fill="rgba(15, 32, 58, 0.16)" />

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
              <rect x="498" y="205" width="44" height="48" rx="8" fill="#1459b3" stroke="#ffffff" strokeWidth="2" />
              <path d="M542 216 Q556 229 542 242" stroke="#1459b3" strokeWidth="5" fill="none" />
              <text x="520" y="234" textAnchor="middle" fill="#ffd54f" fontSize="12" fontWeight="bold">PE</text>
            </g>

            {/* Monitor Base */}
            <rect x="225" y="68" width="210" height="142" rx="12" fill="#1e293b" stroke="#ffffff" strokeWidth="2" />
            <rect x="315" y="210" width="30" height="28" fill="#334155" />
            <rect x="280" y="236" width="100" height="10" rx="5" fill="#1e293b" />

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
                    rx="6"
                    fill={solved ? '#0f7a49' : '#f0f8ff'}
                    stroke={solved ? '#86efac' : '#e54d38'}
                    strokeWidth="3"
                  />
                  {solved ? (
                    <>
                      <text x="320" y="130" textAnchor="middle" fill="#ffffff" fontSize="22">🔒</text>
                      <text x="320" y="156" textAnchor="middle" fill="#dcfce9" fontSize="12" fontWeight="bold">
                        Tela Bloqueada ✓
                      </text>
                    </>
                  ) : (
                    <>
                      <text x="245" y="98" fill="#1459b3" fontSize="10" fontWeight="bold">CADASTRO CIDADÃOS</text>
                      <text x="245" y="118" fill="#17263c" fontSize="9">Maria S. — CPF 123.456...</text>
                      <text x="245" y="134" fill="#17263c" fontSize="9">João P. — CPF 987.654...</text>
                      <text x="245" y="150" fill="#17263c" fontSize="9">Tel: (81) 99999-0000</text>
                      <text x="245" y="176" fill="#e54d38" fontSize="9.5" fontWeight="bold">⚠ Sessão aberta!</text>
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
                    rx="5"
                    fill={solved ? '#dcfce9' : '#fde047'}
                    stroke={solved ? '#0f7a49' : '#b45309'}
                    strokeWidth="2.5"
                  />
                  {solved ? (
                    <text x="444" y="152" textAnchor="middle" fill="#0f7a49" fontSize="20" fontWeight="bold">✓</text>
                  ) : (
                    <>
                      <text x="444" y="140" textAnchor="middle" fill="#78350f" fontSize="9" fontWeight="bold">SENHA:</text>
                      <text x="444" y="156" textAnchor="middle" fill="#78350f" fontSize="9" fontWeight="bold">Pe@2026</text>
                    </>
                  )}
                </g>
              );
            })()}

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
                    rx="10"
                    fill={solved ? '#dcfce9' : '#ffffff'}
                    stroke={solved ? '#0f7a49' : '#e54d38'}
                    strokeWidth="3"
                  />
                  {solved ? (
                    <text x="141" y="328" textAnchor="middle" fill="#0f7a49" fontSize="13" fontWeight="bold">
                      ✓ Pasta Guardada
                    </text>
                  ) : (
                    <>
                      <rect x="68" y="280" width="76" height="16" rx="4" fill="#e54d38" />
                      <text x="74" y="291" fill="#ffffff" fontSize="8.5" fontWeight="bold">LAUDO / CPF</text>
                      <line x1="68" y1="310" x2="210" y2="310" stroke="#94a3b8" strokeWidth="3" />
                      <line x1="68" y1="326" x2="195" y2="326" stroke="#94a3b8" strokeWidth="3" />
                      <line x1="68" y1="342" x2="178" y2="342" stroke="#94a3b8" strokeWidth="3" />
                      <text x="68" y="366" fill="#b42318" fontSize="9.5" fontWeight="bold">⚠ Aberto no balcão!</text>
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
                    rx="10"
                    fill={solved ? '#dcfce9' : '#fff1f0'}
                    stroke={solved ? '#0f7a49' : '#e54d38'}
                    strokeWidth="3"
                  />
                  {solved ? (
                    <text x="518" y="325" textAnchor="middle" fill="#0f7a49" fontSize="11" fontWeight="bold">
                      ✓ Removido
                    </text>
                  ) : (
                    <>
                      <rect x="486" y="306" width="44" height="22" rx="5" fill="#e54d38" />
                      <rect x="530" y="311" width="16" height="12" rx="2" fill="#94a3b8" />
                      <text x="518" y="342" textAnchor="middle" fill="#b42318" fontSize="9" fontWeight="bold">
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
                    rx="10"
                    fill="#334155"
                    stroke={solved ? '#0f7a49' : '#e54d38'}
                    strokeWidth="3"
                  />
                  <rect
                    x={item.x + 24}
                    y={item.y}
                    width={98}
                    height={52}
                    rx="4"
                    fill={solved ? '#dcfce9' : '#ffffff'}
                    stroke="#94a3b8"
                    strokeWidth="2"
                  />
                  {solved ? (
                    <text x={item.x + 73} y={item.y + 32} textAnchor="middle" fill="#0f7a49" fontSize="11" fontWeight="bold">
                      ✓ Recolhido
                    </text>
                  ) : (
                    <>
                      <text x={item.x + 73} y={item.y + 20} textAnchor="middle" fill="#b42318" fontSize="9" fontWeight="bold">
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

        {/* Painel de Relatório + Lista Acessível */}
        <div className="panel-card">
          <h2 className="section-title" style={{ fontSize: '1.15rem', marginBottom: '0.65rem' }}>
            O que você encontrou?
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
              Clique em um item suspeito na imagem ao lado (ou selecione um botão abaixo) para
              entender o risco e ganhar +25 XP.
            </p>
          )}

          <h3 style={{ fontSize: '0.92rem', margin: '0.75rem 0 0.5rem', color: 'var(--pe-blue-dark)' }}>
            Lista acessível de pontos na mesa:
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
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
                    borderColor: solved ? '#6ee7b7' : undefined,
                  }}
                  onClick={() => handleSelectVulnerability(item)}
                >
                  <span>{solved ? `✓ ${item.shortLabel}` : `• Conferir: ${item.shortLabel}`}</span>
                  <span>{solved ? '+25 XP' : 'Ver'}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
