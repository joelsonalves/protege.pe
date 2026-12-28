import React, { useState } from 'react';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { OFFICIAL_SOURCES } from '../data/sources';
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
          ← Voltar aos Desafios
        </button>
      </div>

      <div className="section-header">
        <div>
          <h1 className="section-title">Guia de Bolso e Fontes Consultadas</h1>
          <p className="section-subtitle">
            Explicações em <strong>linguagem simples</strong> sobre LGPD, LAI, segurança digital e
            órgãos de Pernambuco — sempre abertas para consulta rápida.
          </p>
        </div>
      </div>

      <div className="glossary-controls">
        <input
          type="search"
          className="search-input"
          placeholder="Buscar por palavra simples (ex.: tarjamento, golpe, UPA, 20 dias, CPF)..."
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
                {isAttention && <span className="tag tag-perfect">⚠️ Revisar</span>}
              </div>
              <h2 style={{ fontSize: '1.08rem', margin: '0.35rem 0', color: 'var(--pe-blue-dark)' }}>
                {entry.term}
              </h2>
              <p style={{ margin: '0 0 0.65rem', fontSize: '0.94rem' }}>{entry.shortDefinition}</p>
              <p
                style={{
                  margin: '0 0 0.65rem',
                  fontSize: '0.89rem',
                  background: 'var(--pe-blue-light)',
                  padding: '0.65rem 0.8rem',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <strong>💡 No dia a dia:</strong> {entry.practicalTip}
              </p>
              {entry.legalReference && (
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  📚 Base legal: {entry.legalReference}
                </div>
              )}
              {isAttention && (
                <div style={{ marginTop: '0.7rem' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onDismissAttention(entry.id)}
                  >
                    ✓ Entendi, marcar como revisado
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="panel-card" style={{ textAlign: 'center', marginTop: '1rem' }}>
          Nenhum termo encontrado para "{query}". Tente outra palavra simples.
        </div>
      )}

      {/* Seção Dedicada de Fontes Consultadas */}
      <section
        id="fontes-consultadas"
        className="panel-card"
        style={{ marginTop: '2rem' }}
        aria-labelledby="sources-heading"
      >
        <div className="section-header" style={{ marginBottom: '0.5rem' }}>
          <div>
            <h2 id="sources-heading" className="section-title">
              📚 Fontes Oficiais Consultadas
            </h2>
            <p className="section-subtitle">
              Todo o conteúdo educativo desta plataforma foi baseado nas leis brasileiras, normas de
              Pernambuco e cartilhas oficiais abaixo:
            </p>
          </div>
        </div>

        <div className="sources-grid">
          {OFFICIAL_SOURCES.map((source) => (
            <article key={source.id} className="source-card">
              <span className="tag tag-region" style={{ alignSelf: 'flex-start' }}>
                {source.shortTag}
              </span>
              <h3 style={{ margin: '0.2rem 0 0', fontSize: '0.98rem', color: 'var(--pe-blue-dark)' }}>
                {source.title}
              </h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                {source.organ}
              </span>
              <p style={{ margin: '0.25rem 0 0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {source.summary}
              </p>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="source-link"
              >
                Abrir fonte oficial ↗
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
