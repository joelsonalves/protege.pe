import React, { useEffect, useMemo, useState } from 'react';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { OFFICIAL_SOURCES } from '../data/sources';
import { GlossaryEntry } from '../types/game';

interface GlossaryViewProps {
  attentionTopics: string[];
  highlightTopicId?: string;
  initialTab?: 'terms' | 'sources';
  onDismissAttention: (topicId: string) => void;
  onBackToMap: () => void;
}

type CategoryFilter = 'all' | 'attention' | GlossaryEntry['category'];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function getInitialLetter(term: string): string {
  const normalized = normalizeText(term).trim();
  const firstChar = normalized.charAt(0).toUpperCase();
  return /[A-Z]/.test(firstChar) ? firstChar : '#';
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({
  attentionTopics,
  highlightTopicId,
  initialTab = 'terms',
  onDismissAttention,
  onBackToMap,
}) => {
  const [activeTab, setActiveTab] = useState<'terms' | 'sources'>(initialTab);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (highlightTopicId) {
      setActiveTab('terms');
      setCategory('all');
      setSelectedLetter('ALL');
      setQuery('');
    }
  }, [highlightTopicId]);

  const sortedEntries = useMemo(
    () =>
      [...GLOSSARY_ENTRIES].sort((a, b) =>
        a.term.localeCompare(b.term, 'pt-BR', { sensitivity: 'base' })
      ),
    []
  );

  const availableLetters = useMemo(() => {
    const letters = new Set<string>();
    for (const entry of sortedEntries) {
      letters.add(getInitialLetter(entry.term));
    }
    return letters;
  }, [sortedEntries]);

  const normalizedQuery = normalizeText(query.trim());

  const filtered = useMemo(() => {
    return sortedEntries.filter((entry) => {
      if (category === 'attention' && !attentionTopics.includes(entry.id)) {
        return false;
      }
      if (category !== 'all' && category !== 'attention' && entry.category !== category) {
        return false;
      }
      if (selectedLetter !== 'ALL' && getInitialLetter(entry.term) !== selectedLetter) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        normalizeText(entry.term).includes(normalizedQuery) ||
        normalizeText(entry.shortDefinition).includes(normalizedQuery) ||
        normalizeText(entry.practicalTip).includes(normalizedQuery) ||
        normalizeText(entry.category).includes(normalizedQuery) ||
        normalizeText(entry.legalReference ?? '').includes(normalizedQuery)
      );
    });
  }, [sortedEntries, category, attentionTopics, selectedLetter, normalizedQuery]);

  return (
    <div className="container">
      <div className="player-topbar">
        <button type="button" className="btn btn-secondary btn-sm" onClick={onBackToMap}>
          ← Voltar aos Desafios
        </button>
      </div>

      <div className="section-header">
        <div>
          <h1 className="section-title">Glossário de Termos e Fontes Oficiais</h1>
          <p className="section-subtitle">
            Entenda em <strong>linguagem simples</strong> as siglas e os conceitos de LGPD, LAI, ECA
            Digital, Segurança e órgãos de Pernambuco — sempre abertos para consulta rápida.
          </p>
        </div>

        {/* Abas internas limpas: Termos A–Z | Fontes Oficiais */}
        <div className="glossary-main-tabs" role="tablist" aria-label="Seções do Glossário">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'terms'}
            className={`region-tab ${activeTab === 'terms' ? 'active' : ''}`}
            onClick={() => setActiveTab('terms')}
          >
            📖 Termos de A–Z ({GLOSSARY_ENTRIES.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'sources'}
            className={`region-tab ${activeTab === 'sources' ? 'active' : ''}`}
            onClick={() => setActiveTab('sources')}
          >
            📚 Fontes Oficiais ({OFFICIAL_SOURCES.length})
          </button>
        </div>
      </div>

      {activeTab === 'terms' && (
        <>
          <div className="glossary-controls">
            <input
              type="search"
              className="search-input"
              placeholder="Buscar termo ou sigla (ex.: tarjamento, anpd, dpo, loot box, sei-pe, pix)..."
              aria-label="Pesquisar no Glossário"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedLetter('ALL');
              }}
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
                  ⚠️ Revisar ({attentionTopics.length})
                </button>
              )}
              {(['LGPD', 'LAI', 'ECA Digital', 'Segurança', 'Pernambuco'] as const).map((cat) => (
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

          {/* Barra Alfabética A–Z */}
          <div className="alpha-bar" role="group" aria-label="Filtrar termos por letra inicial">
            <button
              type="button"
              className={`alpha-btn ${selectedLetter === 'ALL' ? 'active' : ''}`}
              onClick={() => setSelectedLetter('ALL')}
            >
              A–Z
            </button>
            {availableLetters.has('#') && (
              <button
                type="button"
                className={`alpha-btn ${selectedLetter === '#' ? 'active' : ''}`}
                onClick={() => setSelectedLetter('#')}
                title="Termos iniciados por número (ex.: 2FA)"
              >
                0–9
              </button>
            )}
            {ALPHABET.map((letter) => {
              const hasItems = availableLetters.has(letter);
              return (
                <button
                  key={letter}
                  type="button"
                  disabled={!hasItems}
                  className={`alpha-btn ${selectedLetter === letter ? 'active' : ''}`}
                  onClick={() => setSelectedLetter(letter)}
                >
                  {letter}
                </button>
              );
            })}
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
                  <p style={{ margin: '0 0 0.65rem', fontSize: '0.94rem' }}>
                    {entry.shortDefinition}
                  </p>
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
              Nenhum termo encontrado com esses filtros. Tente limpar a busca ou clicar em{' '}
              <strong>A–Z</strong>.
            </div>
          )}
        </>
      )}

      {activeTab === 'sources' && (
        <section
          id="fontes-consultadas"
          className="panel-card"
          aria-labelledby="sources-heading"
        >
          <div className="section-header" style={{ marginBottom: '0.5rem' }}>
            <div>
              <h2 id="sources-heading" className="section-title">
                📚 Fontes Oficiais Consultadas
              </h2>
              <p className="section-subtitle">
                Todo o conteúdo educativo do Protege PE foi baseado nas leis brasileiras, normas de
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
      )}
    </div>
  );
};
