import React, { useState } from 'react';
import { Choice, Mission } from '../types/game';
import { SceneArtwork } from './SceneArtwork';

interface ScenarioPlayerProps {
  mission: Mission;
  onComplete: (result: {
    missionId: string;
    earnedXp: number;
    maxXp: number;
    attentionTopicIds: string[];
  }) => void;
  onBackToMap: () => void;
  onOpenGlossaryTopic: (topicId: string) => void;
}

export const ScenarioPlayer: React.FC<ScenarioPlayerProps> = ({
  mission,
  onComplete,
  onBackToMap,
  onOpenGlossaryTopic,
}) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);
  const [earnedXp, setEarnedXp] = useState(0);
  const [riskyTopics, setRiskyTopics] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const scene = mission.scenes[sceneIndex];
  const maxXp = mission.scenes.length * 40;

  const handleSelectChoice = (choice: Choice) => {
    if (selectedChoice) return;
    setSelectedChoice(choice);
    setEarnedXp((prev) => prev + choice.xp);
    if (choice.quality === 'risky') {
      setRiskyTopics((prev) =>
        prev.includes(choice.glossaryTopicId) ? prev : [...prev, choice.glossaryTopicId]
      );
    }
  };

  const handleNext = () => {
    if (sceneIndex + 1 < mission.scenes.length) {
      setSceneIndex((prev) => prev + 1);
      setSelectedChoice(null);
    } else {
      setFinished(true);
      onComplete({
        missionId: mission.id,
        earnedXp,
        maxXp,
        attentionTopicIds: riskyTopics,
      });
    }
  };

  const handleReplay = () => {
    setSceneIndex(0);
    setSelectedChoice(null);
    setEarnedXp(0);
    setRiskyTopics([]);
    setFinished(false);
  };

  if (finished) {
    const isPerfect = earnedXp === maxXp;
    return (
      <div className="container player-wrapper">
        <div className="player-card">
          <div className="player-scene-header">
            <SceneArtwork theme={mission.sceneTheme} />
            <div className="player-scene-overlay">
              <span className="location-pill">📍 {mission.locationName}</span>
              <span className="location-pill">
                {isPerfect ? '⭐ Pontuação Máxima!' : '✓ Missão Concluída'}
              </span>
            </div>
          </div>

          <div className="player-body">
            <h1 className="section-title" style={{ marginBottom: '0.5rem' }}>
              {isPerfect
                ? `Parabéns! Você gabaritou "${mission.title}"!`
                : `Missão "${mission.title}" concluída!`}
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: 0 }}>
              Você conquistou <strong>{earnedXp} de {maxXp} XP</strong> nesta jornada.
              {riskyTopics.length > 0 &&
                ' Os temas em que houve risco foram salvos automaticamente em "Pontos de Atenção" no seu Guia de Bolso para revisão rápida.'}
            </p>

            <div
              style={{
                background: 'var(--bg-page)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.15rem',
                margin: '1.15rem 0',
              }}
            >
              <strong style={{ display: 'block', marginBottom: '0.4rem' }}>
                Competências praticadas nesta missão:
              </strong>
              <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                {mission.competencies.map((comp) => (
                  <li key={comp}>{comp}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={onBackToMap}>
                ← Voltar ao Mapa de Pernambuco
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleReplay}>
                Jogar missão novamente
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container player-wrapper">
      <div className="player-topbar">
        <button type="button" className="btn btn-secondary btn-sm" onClick={onBackToMap}>
          ← Voltar ao Mapa
        </button>
        <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--pe-blue-dark)' }}>
          Cena {sceneIndex + 1} de {mission.scenes.length} • {earnedXp} XP acumulados
        </span>
      </div>

      <article className="player-card" aria-labelledby="mission-title">
        <div className="player-scene-header">
          <SceneArtwork theme={mission.sceneTheme} />
          <div className="player-scene-overlay">
            <span className="location-pill">📍 {scene.locationLabel}</span>
            <span className="location-pill">
              {mission.role === 'cidadao' ? '🙋 Visão do Cidadão' : '🏛️ Visão do Servidor'}
            </span>
          </div>
        </div>

        <div className="player-body">
          <h1 id="mission-title" className="section-title" style={{ marginBottom: '0.85rem' }}>
            {mission.title}
          </h1>

          {/* 1. Dialogue format */}
          {scene.format === 'dialogue' && (
            <div className="dialogue-box">
              {scene.speaker && (
                <div className="speaker-name">
                  {scene.speaker}{' '}
                  {scene.speakerRole && (
                    <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>
                      — {scene.speakerRole}
                    </span>
                  )}
                </div>
              )}
              <p style={{ margin: 0 }}>{scene.narrative}</p>
            </div>
          )}

          {/* 2. Document triage format (LAI x LGPD) */}
          {scene.format === 'document' && scene.document && (
            <>
              <p style={{ marginTop: 0 }}>{scene.narrative}</p>
              <div className="doc-preview" aria-label="Prévia de documento oficial simulado">
                <div className="doc-header-row">
                  <strong>{scene.document.header}</strong>
                  <span>Protocolo: {scene.document.protocol}</span>
                </div>
                <div>
                  <strong>Solicitante / Destino:</strong> {scene.document.requester}
                </div>
                <div>
                  <strong>Assunto:</strong> {scene.document.subject}
                </div>
                <div className="doc-excerpt">{scene.document.excerpt}</div>
              </div>
            </>
          )}

          {/* 3. Message / Phishing format */}
          {scene.format === 'message' && scene.message && (
            <>
              <p style={{ marginTop: 0 }}>{scene.narrative}</p>
              <div className="msg-preview" aria-label="Prévia de mensagem simulada">
                <div className={`msg-header ${scene.message.channel}`}>
                  <span>
                    {scene.message.channel === 'whatsapp' ? '💬 WhatsApp' : '✉️ E-mail'} •{' '}
                    {scene.message.senderName} ({scene.message.senderAddress})
                  </span>
                  <span>{scene.message.timestamp}</span>
                </div>
                <div className="msg-body">
                  {scene.message.subject && (
                    <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>
                      Assunto: {scene.message.subject}
                    </div>
                  )}
                  <div className="msg-bubble">
                    {scene.message.body}
                    {scene.message.linkPreview && (
                      <div className="msg-link-box">🔗 {scene.message.linkPreview}</div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Choices */}
          <div className="choices-list" role="group" aria-label="Opções de decisão">
            {scene.choices.map((choice) => {
              const isSelected = selectedChoice?.id === choice.id;
              let stateClass = '';
              if (isSelected) {
                stateClass = `selected-${choice.quality}`;
              }
              return (
                <button
                  key={choice.id}
                  type="button"
                  className={`choice-btn ${stateClass}`}
                  disabled={Boolean(selectedChoice)}
                  onClick={() => handleSelectChoice(choice)}
                >
                  {choice.label}
                </button>
              );
            })}
          </div>

          {/* Immediate human-centered feedback + Progressive disclosure legal basis */}
          {selectedChoice && (
            <div className={`feedback-box ${selectedChoice.quality}`} role="status" aria-live="polite">
              <div style={{ fontWeight: 700, marginBottom: '0.35rem' }}>
                {selectedChoice.quality === 'ideal' && `✅ Decisão Ideal (+${selectedChoice.xp} XP)`}
                {selectedChoice.quality === 'partial' && `⚠️ Atenção — Proteção Parcial (+${selectedChoice.xp} XP)`}
                {selectedChoice.quality === 'risky' && `🚨 Risco de Privacidade ou Segurança (+${selectedChoice.xp} XP)`}
              </div>
              <p style={{ margin: 0 }}>{selectedChoice.consequence}</p>

              <details className="legal-drawer">
                <summary>📚 Ver Base Legal e Aprofundar no Guia de Bolso</summary>
                <p style={{ margin: '0.5rem 0 0.65rem' }}>{selectedChoice.legalBasis}</p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onOpenGlossaryTopic(selectedChoice.glossaryTopicId)}
                >
                  Abrir conceito no Guia de Bolso →
                </button>
              </details>

              <div style={{ marginTop: '1rem' }}>
                <button type="button" className="btn btn-primary" onClick={handleNext}>
                  {sceneIndex + 1 < mission.scenes.length ? 'Próxima cena →' : 'Concluir missão ✓'}
                </button>
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
};
