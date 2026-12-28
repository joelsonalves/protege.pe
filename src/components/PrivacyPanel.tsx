import React, { useState } from 'react';
import { GameState } from '../types/game';
import { serializeStateForExport, STORAGE_KEY } from '../state/storage';

interface PrivacyPanelProps {
  state: GameState;
  storageAvailable: boolean;
  onToggleSharedMode: (enabled: boolean) => void;
  onResetAll: () => void;
  onBackToMap: () => void;
}

export const PrivacyPanel: React.FC<PrivacyPanelProps> = ({
  state,
  storageAvailable,
  onToggleSharedMode,
  onResetAll,
  onBackToMap,
}) => {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleExportJson = () => {
    const json = serializeStateForExport(state);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pernambuco-protege-meus-dados.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setStatusMsg('Arquivo JSON exportado diretamente pelo seu navegador (cópia em formato interoperável — inspirado na LGPD, Art. 18, II e V).');
  };

  const handleConfirmDelete = () => {
    onResetAll();
    setConfirmingDelete(false);
    setStatusMsg('Todos os seus dados locais foram eliminados do navegador (direito à eliminação de dados opcionais — LGPD, Art. 18, VI).');
  };

  return (
    <div className="container" style={{ maxWidth: '860px' }}>
      <div className="player-topbar">
        <button type="button" className="btn btn-secondary btn-sm" onClick={onBackToMap}>
          ← Voltar aos Desafios
        </button>
      </div>

      <section className="panel-card" style={{ marginBottom: '1.25rem' }}>
        <h1 className="section-title" style={{ marginBottom: '0.4rem' }}>
          Minha Privacidade (LGPD na Prática)
        </h1>
        <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
          Esta plataforma aplica <strong>Privacy by Design</strong> (LGPD, Art. 46, § 2º): não
          envia nem armazena seus dados em servidores, não usa banco de dados, cookies de
          rastreamento nem Google Analytics, e adota política restritiva de segurança (
          <code>Content-Security-Policy</code> com <code>connect-src 'none'</code>) para impedir
          conexões de dados a serviços externos.
        </p>

        <div
          style={{
            background: 'var(--pe-green-soft)',
            border: '1px solid #a7dfc5',
            borderRadius: 'var(--radius-md)',
            padding: '0.9rem 1.1rem',
            marginBottom: '1.15rem',
            fontSize: '0.92rem',
          }}
        >
          <strong>Status do Armazenamento:</strong>{' '}
          {!storageAvailable
            ? 'Armazenamento local indisponível neste navegador (modo apenas em memória).'
            : state.sharedDeviceMode
            ? 'Modo Computador Compartilhado ATIVO — nenhum dado está sendo gravado no localStorage.'
            : `Dados salvos exclusivamente no seu navegador sob a chave "${STORAGE_KEY}".`}
        </div>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            marginBottom: '1.25rem',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          <input
            type="checkbox"
            checked={state.sharedDeviceMode}
            onChange={(e) => onToggleSharedMode(e.target.checked)}
          />
          <span>
            Ativar Modo Computador Compartilhado (remove imediatamente os dados do localStorage e
            mantém o progresso apenas enquanto esta aba estiver aberta)
          </span>
        </label>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
          <button type="button" className="btn btn-primary" onClick={handleExportJson}>
            ⬇️ Exportar meus dados (.json)
          </button>

          {!confirmingDelete ? (
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => setConfirmingDelete(true)}
            >
              🗑️ Apagar todos os meus dados
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 700, color: 'var(--status-risky)', fontSize: '0.9rem' }}>
                Confirmar exclusão permanente?
              </span>
              <button type="button" className="btn btn-danger btn-sm" onClick={handleConfirmDelete}>
                Sim, apagar agora
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setConfirmingDelete(false)}
              >
                Cancelar
              </button>
            </div>
          )}
        </div>

        {statusMsg && (
          <div className="feedback-box ideal" role="status" style={{ marginTop: 0 }}>
            {statusMsg}
          </div>
        )}
      </section>

      <section className="panel-card">
        <h2 className="section-title" style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>
          Transparência Total: Dados Salvos Atualmente
        </h2>
        <p className="section-subtitle" style={{ marginBottom: '0.85rem' }}>
          {state.sharedDeviceMode || !storageAvailable
            ? 'Abaixo está exatamente o objeto JSON mantido apenas na memória desta aba — nada está gravado no localStorage (Direito de Acesso — LGPD, Art. 18, II):'
            : 'Abaixo está exatamente o objeto JSON armazenado no seu navegador (Direito de Acesso — LGPD, Art. 18, II):'}
        </p>
        <pre className="json-viewer" aria-label="Visualizador JSON dos dados locais">
          {JSON.stringify(state, null, 2)}
        </pre>
      </section>
    </div>
  );
};
