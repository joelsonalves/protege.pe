import React, { useState } from 'react';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { GlossaryEntry } from '../types/game';

interface GlossaryViewProps {
  attentionTopics: string[];
  highlightTopicId?: string;
  onDismissAttention: (topicId: string) => void;
  onBackToMap: () => void;
}

type CategoryFilter = 'all' | 'attention' | GlossaryEntry['category'];

export const GlossaryView: React.FC<GlossaryViewProps> = ({
  attentionTopics,
  highlightTopicId,
  onDismissAttention,
  onBackToMap,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = GLOSSARY_ENTRIES.filter((entry) => {
    if (category === 'attention' && !attentionTopics.includes(entry.id)) {
      return false;
    }
    if (category !== 'all' && category !== 'attention' && entry.category !== category) {
      return false;
    }
    if (!normalizedQuery) return true;
    return (
      entry.term.toLowerCase().includes(normalizedQuery) ||
      entry.shortDefinition.toLowerCase().includes(normalizedQuery) ||
      entry.practicalTip.toLowerCase().includes(normalizedQuery) ||
      (entry.legalReference?.toLowerCase().includes(normalizedQuery) ?? false)
    );
  });

  return (
    <div className="container">
      <div className="player-topbar">
        <button type="button" className="btn btn-secondary btn-sm" onClick={onBackToMap}>
          ← Voltar ao Mapa
        </button>
      </div>

      <div className="section-header">
        <div>
          <h1 className="section-title">Guia de Bolso — LGPD, LAI, Segurança e Pernambuco</h1>
          <p className="section-subtitle">
            Sempre desbloqueado para consulta rápida. Quando você escolhe uma opção de risco em uma
            missão, o tema aparece destacado em <strong>Pontos de Atenção</strong> para revisão.
          </p>
        </div>
      </div>

      <div className="glossary-controls">
        <input
          type="search"
          className="search-input"
          placeholder="Pesquisar termo, artigo ou órgão (ex.: tarjamento, UPA, SEI-PE, 20 dias)..."
          aria-label="Pesquisar no Guia de Bolso"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="region-tabs" style={{ marginBottom: 0 }}>
          <button
            type="button"
            className={`region-tab ${category === 'all' ? 'active' : ''}`}
            onClick={() => setCategory('all')}
          >
            Todos ({GLOSSARY_ENTRIES.length})
          </button>
          {attentionTopics.length > 0 && (
            <button
              type="button"
              className={`region-tab ${category === 'attention' ? 'active' : ''}`}
              onClick={() => setCategory('attention')}
            >
              ⚠️ Pontos de Atenção ({attentionTopics.length})
            </button>
          )}
          {(['LGPD', 'LAI', 'Segurança', 'Pernambuco'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`region-tab ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="glossary-grid">
        {filtered.map((entry) => {
          const isAttention = attentionTopics.includes(entry.id);
          const isHighlighted = highlightTopicId === entry.id;
          return (
            <article
              key={entry.id}
              className={`glossary-card ${isAttention || isHighlighted ? 'attention' : ''}`}
            >
              <div className="mission-meta">
                <span className="tag tag-region">{entry.category}</span>
                {isAttention && <span className="tag tag-perfect">⚠️ Ponto de Atenção</span>}
              </div>
              <h2 style={{ fontSize: '1.05rem', margin: '0.35rem 0', color: 'var(--pe-blue-dark)' }}>
                {entry.term}
              </h2>
              <p style={{ margin: '0 0 0.65rem', fontSize: '0.92rem' }}>{entry.shortDefinition}</p>
              <p
                style={{
                  margin: '0 0 0.65rem',
                  fontSize: '0.88rem',
                  background: 'var(--bg-page)',
                  padding: '0.6rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <strong>Na prática:</strong> {entry.practicalTip}
              </p>
              {entry.legalReference && (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  📚 {entry.legalReference}
                </div>
              )}
              {isAttention && (
                <div style={{ marginTop: '0.65rem' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onDismissAttention(entry.id)}
                  >
                    ✓ Marcar como revisado
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="panel-card" style={{ textAlign: 'center', marginTop: '1rem' }}>
          Nenhum termo encontrado para "{query}". Tente outra palavra-chave.
        </div>
      )}
    </div>
  );
};
