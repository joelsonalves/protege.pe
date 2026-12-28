import React, { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { MISSIONS } from './data/missions';
import { RouteView } from './types/game';
import {
  clearStateFromStorage,
  loadStateFromStorage,
  saveStateToStorage,
  STORAGE_KEY,
} from './state/storage';
import { deriveProgress, gameReducer } from './state/gameReducer';
import { Header } from './components/Header';
import { PernambucoMap } from './components/PernambucoMap';
import { ScenarioPlayer } from './components/ScenarioPlayer';
import { CleanDeskGame } from './components/CleanDeskGame';
import { BadgesView } from './components/BadgesView';
import { GlossaryView } from './components/GlossaryView';
import { PrivacyPanel } from './components/PrivacyPanel';

const VALID_MISSION_IDS = new Set(MISSIONS.map((m) => m.id));

function parseHashToRoute(hash: string): RouteView {
  const cleaned = hash.replace(/^#\/?/, '');
  if (!cleaned || cleaned === 'mapa') return { name: 'map' };
  if (cleaned === 'mesa-limpa') return { name: 'clean-desk' };
  if (cleaned === 'conquistas') return { name: 'badges' };
  if (cleaned === 'privacidade') return { name: 'privacy' };
  if (cleaned.startsWith('guia')) {
    const [, topicId] = cleaned.split('/');
    return { name: 'glossary', highlightTopicId: topicId || undefined };
  }
  if (cleaned.startsWith('missao/')) {
    const missionId = cleaned.slice('missao/'.length);
    if (VALID_MISSION_IDS.has(missionId)) {
      return { name: 'mission', missionId };
    }
  }
  return { name: 'map' };
}

function routeToHash(view: RouteView): string {
  switch (view.name) {
    case 'map':
      return '#/mapa';
    case 'mission':
      return `#/missao/${view.missionId}`;
    case 'clean-desk':
      return '#/mesa-limpa';
    case 'badges':
      return '#/conquistas';
    case 'glossary':
      return view.highlightTopicId ? `#/guia/${view.highlightTopicId}` : '#/guia';
    case 'privacy':
      return '#/privacidade';
  }
}

export const App: React.FC = () => {
  const initialLoad = useMemo(() => loadStateFromStorage(VALID_MISSION_IDS), []);
  const [state, dispatch] = useReducer(gameReducer, initialLoad.state);
  const [storageNotice, setStorageNotice] = useState<string | undefined>(initialLoad.notice);
  const [route, setRoute] = useState<RouteView>(() => parseHashToRoute(window.location.hash));

  const progress = useMemo(() => deriveProgress(state, MISSIONS), [state]);

  const skipNextSaveRef = useRef(false);

  // Persist to localStorage whenever state changes (skips immediately after explicit delete)
  useEffect(() => {
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }
    const res = saveStateToStorage(state);
    if (!res.ok && res.error) {
      setStorageNotice(res.error);
    }
  }, [state]);

  // Sync across multiple open tabs
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        const reloaded = loadStateFromStorage(VALID_MISSION_IDS);
        dispatch({ type: 'HYDRATE_FROM_STORAGE', state: reloaded.state });
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Hash-based navigation so browser Back/Forward works seamlessly on GitHub Pages
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (view: RouteView) => {
    const nextHash = routeToHash(view);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeMission =
    route.name === 'mission' ? MISSIONS.find((m) => m.id === route.missionId) : undefined;

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Header
        route={route}
        activeRole={state.activeRole}
        progress={progress}
        attentionCount={state.attentionTopics.length}
        onNavigate={navigate}
      />

      {storageNotice && (
        <div className="notice-banner no-print" role="status">
          <div className="container notice-banner-inner">
            <span>ℹ️ {storageNotice}</span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setStorageNotice(undefined)}
            >
              Entendi
            </button>
          </div>
        </div>
      )}

      <main id="main-content" className="main-content">
        {route.name === 'map' && (
          <PernambucoMap
            state={state}
            missions={MISSIONS}
            progress={progress}
            onChangeRole={(role) => dispatch({ type: 'SET_ROLE', role })}
            onToggleSharedMode={(enabled) => dispatch({ type: 'SET_SHARED_DEVICE_MODE', enabled })}
            onStartMission={(missionId) => navigate({ name: 'mission', missionId })}
            onOpenCleanDesk={() => navigate({ name: 'clean-desk' })}
            onOpenSources={() => navigate({ name: 'glossary' })}
          />
        )}

        {route.name === 'mission' && activeMission && (
          <ScenarioPlayer
            key={activeMission.id}
            mission={activeMission}
            onComplete={(result) => dispatch({ type: 'COMPLETE_MISSION', ...result })}
            onBackToMap={() => navigate({ name: 'map' })}
            onOpenGlossaryTopic={(topicId) =>
              navigate({ name: 'glossary', highlightTopicId: topicId })
            }
          />
        )}

        {route.name === 'clean-desk' && (
          <CleanDeskGame
            foundIds={state.cleanDeskFoundIds}
            onFindItem={(itemId, mistakesMade) =>
              dispatch({ type: 'FIND_CLEAN_DESK_ITEM', itemId, mistakesMade })
            }
            onBackToMap={() => navigate({ name: 'map' })}
            onOpenGlossaryTopic={(topicId) =>
              navigate({ name: 'glossary', highlightTopicId: topicId })
            }
          />
        )}

        {route.name === 'badges' && (
          <BadgesView
            state={state}
            progress={progress}
            onUpdatePlayerName={(name) => dispatch({ type: 'SET_PLAYER_NAME', name })}
            onBackToMap={() => navigate({ name: 'map' })}
          />
        )}

        {route.name === 'glossary' && (
          <GlossaryView
            attentionTopics={state.attentionTopics}
            highlightTopicId={route.highlightTopicId}
            onDismissAttention={(topicId) =>
              dispatch({ type: 'REMOVE_ATTENTION_TOPIC', topicId })
            }
            onBackToMap={() => navigate({ name: 'map' })}
          />
        )}

        {route.name === 'privacy' && (
          <PrivacyPanel
            state={state}
            storageAvailable={initialLoad.storageAvailable}
            onToggleSharedMode={(enabled) => dispatch({ type: 'SET_SHARED_DEVICE_MODE', enabled })}
            onResetAll={() => {
              skipNextSaveRef.current = true;
              clearStateFromStorage();
              dispatch({ type: 'RESET_ALL' });
            }}
            onBackToMap={() => navigate({ name: 'map' })}
          />
        )}
      </main>

      <footer className="site-footer no-print">
        <div className="container footer-inner">
          <div>
            <strong>Pernambuco Protege</strong> — Plataforma educativa em linguagem simples sobre
            LGPD, LAI, segurança digital e privacidade.{' '}
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ marginLeft: '0.4rem' }}
              onClick={() => navigate({ name: 'glossary' })}
            >
              📚 Fontes Consultadas
            </button>
          </div>
          <div>
            Conteúdo educativo independente (não substitui orientação jurídica nem constitui canal
            oficial de protocolo). Em casos reais no Governo de Pernambuco, procure o Encarregado
            pelo Tratamento de Dados (DPO) do órgão ou a Ouvidoria/SCGE-PE; em demandas gerais de
            proteção de dados, consulte a ANPD.
          </div>
        </div>
      </footer>
    </div>
  );
};
