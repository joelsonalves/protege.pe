import React, { useMemo, useState } from 'react';
import { Choice, Mission } from '../types/game';
import { SceneArtwork } from './SceneArtwork';
import { getShuffledChoices } from '../utils/shuffleChoices';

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

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

function formatXpDelta(xp: number): string {
  return xp >= 0 ? `+${xp} XP` : `${xp} XP`;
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

  const shuffledChoices = useMemo(
    () => getShuffledChoices(scene.id, scene.choices),
    [scene.id, scene.choices]
  );

  const handleSelectChoice = (choice: Choice) => {
    if (selectedChoice) return;
    setSelectedChoice(choice);
    setEarnedXp((prev) => prev + choice.xp);
    if (choice.quality !== 'ideal') {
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
        earnedXp: Math.max(0, earnedXp),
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
    const savedXp = Math.max(0, earnedXp);
    return (
      <div className="container player-wrapper">
        <div className="player-card">
          <div className="player-scene-header">
            <SceneArtwork theme={mission.sceneTheme} />
            <div className="player-scene-gradient" />
            <div className="player-scene-overlay">
              <span className="location-pill">📍 {mission.locationName}</span>
              <span className="location-pill">
                {isPerfect ? '⭐⭐⭐ Nota Máxima!' : '✓ Missão Concluída'}
              </span>
            </div>
          </div>

          <div className="player-body">
            <h1 className="section-title" style={{ marginBottom: '0.5rem' }}>
              {isPerfect
                ? `Show de bola! Você acertou tudo em "${mission.title}"!`
                : `Missão "${mission.title}" concluída!`}
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: 0 }}>
              Saldo final desta tentativa: <strong>{earnedXp} XP</strong> (computado:{' '}
              <strong>{savedXp} de {maxXp} XP</strong>).
              {riskyTopics.length > 0 &&
                ' Os temas em que você perdeu pontos foram salvos em "Pontos de Atenção" no Guia de Bolso para revisão.'}
            </p>

            <div
              style={{
                background: 'var(--pe-blue-light)',
                border: '2px solid #c3daf7',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.2rem',
                margin: '1.15rem 0',
              }}
            >
              <strong style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--pe-blue-dark)' }}>
                O que você praticou aqui:
              </strong>
              <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
                {mission.competencies.map((comp) => (
                  <li key={comp}>{comp}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={onBackToMap}>
                ← Escolher outro destino
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleReplay}>
                Jogar de novo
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
          ← Voltar aos Desafios
        </button>
        <span
          className="xp-pill"
          style={
            earnedXp < 0
              ? { background: 'var(--status-risky-bg)', borderColor: '#fca5a5', color: 'var(--status-risky)' }
              : undefined
          }
        >
          Pergunta {sceneIndex + 1} de {mission.scenes.length} • Pontos: {earnedXp} XP
        </span>
      </div>

      <article className="player-card" aria-labelledby="mission-title">
        <div className="player-scene-header">
          <SceneArtwork theme={mission.sceneTheme} />
          <div className="player-scene-gradient" />
          <div className="player-scene-overlay">
            <span className="location-pill">📍 {scene.locationLabel}</span>
            <span className="location-pill">
              {mission.role === 'cidadao' ? '🙋 Papel: Cidadão(ã)' : '🏛️ Papel: Servidor(a) PE'}
            </span>
          </div>
        </div>

        <div className="player-body">
          <h1 id="mission-title" className="section-title" style={{ marginBottom: '0.9rem' }}>
            {mission.title}
          </h1>

          {/* 1. Diálogo */}
          {scene.format === 'dialogue' && (
            <div className="dialogue-box">
              {scene.speaker && (
                <div className="speaker-name">
                  💬 {scene.speaker}{' '}
                  {scene.speakerRole && (
                    <span style={{ fontWeight: 500, color: 'var(--text-muted)' }}>
                      — {scene.speakerRole}
                    </span>
                  )}
                </div>
              )}
              <p style={{ margin: 0 }}>{scene.narrative}</p>
            </div>
          )}

          {/* 2. Documento LAI x LGPD */}
          {scene.format === 'document' && scene.document && (
            <>
              <p style={{ marginTop: 0 }}>{scene.narrative}</p>
              <div className="doc-preview" aria-label="Prévia de documento oficial simulado">
                <div className="doc-header-row">
                  <strong>📄 {scene.document.header}</strong>
                  <span>Protocolo: {scene.document.protocol}</span>
                </div>
                <div>
                  <strong>Quem pediu / Destino:</strong> {scene.document.requester}
                </div>
                <div>
                  <strong>Assunto:</strong> {scene.document.subject}
                </div>
                <div className="doc-excerpt">{scene.document.excerpt}</div>
              </div>
            </>
          )}

          {/* 3. Mensagem / Golpe */}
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

          {/* 4 Opções Embaralhadas com Letras A/B/C/D */}
          <div className="choices-list" role="group" aria-label="Escolha o que você faria">
            {shuffledChoices.map((choice, idx) => {
              const isSelected = selectedChoice?.id === choice.id;
              const stateClass = isSelected ? `selected-${choice.quality}` : '';
              return (
                <button
                  key={choice.id}
                  type="button"
                  className={`choice-btn ${stateClass}`}
                  disabled={Boolean(selectedChoice)}
                  onClick={() => handleSelectChoice(choice)}
                >
                  <span style={{ color: 'var(--pe-blue)', marginRight: '0.55rem' }}>
                    {OPTION_LETTERS[idx]})
                  </span>
                  {choice.label}
                </button>
              );
            })}
          </div>

          {/* Feedback claro com pontuação positiva ou negativa */}
          {selectedChoice && (
            <div className={`feedback-box ${selectedChoice.quality}`} role="status" aria-live="polite">
              <div style={{ fontWeight: 800, marginBottom: '0.35rem', fontSize: '1.02rem' }}>
                {selectedChoice.quality === 'ideal' &&
                  `🎉 100% Correto! (${formatXpDelta(selectedChoice.xp)})`}
                {selectedChoice.quality === 'partial' &&
                  `⚠️ Parcialmente correto — risco leve (${formatXpDelta(selectedChoice.xp)})`}
                {selectedChoice.quality === 'risky' &&
                  `🚨 Incorreto — risco moderado (${formatXpDelta(selectedChoice.xp)})`}
                {selectedChoice.quality === 'critical' &&
                  `⛔ Incorreto — risco alto! (${formatXpDelta(selectedChoice.xp)})`}
              </div>
              <p style={{ margin: 0 }}>{selectedChoice.consequence}</p>

              <details className="legal-drawer">
                <summary>📚 Ver a lei e a fonte consultada</summary>
                <p style={{ margin: '0.5rem 0 0.65rem' }}>{selectedChoice.legalBasis}</p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onOpenGlossaryTopic(selectedChoice.glossaryTopicId)}
                >
                  Abrir explicação simples + fontes no Guia de Bolso →
                </button>
              </details>

              <div style={{ marginTop: '1rem' }}>
                <button type="button" className="btn btn-primary" onClick={handleNext}>
                  {sceneIndex + 1 < mission.scenes.length ? 'Próximo desafio →' : 'Finalizar missão ✓'}
                </button>
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
};
