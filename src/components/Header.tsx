import React from 'react';
import { DerivedProgress, Role, RouteView } from '../types/game';

interface HeaderProps {
  route: RouteView;
  activeRole: Role;
  progress: DerivedProgress;
  attentionCount: number;
  onNavigate: (view: RouteView) => void;
  onChangeRole: (role: Role) => void;
}

export const Header: React.FC<HeaderProps> = ({
  route,
  activeRole,
  progress,
  attentionCount,
  onNavigate,
  onChangeRole,
}) => {
  return (
    <header className="site-header no-print">
      <div className="pe-ribbon" aria-hidden="true" />
      <div className="container header-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={() => onNavigate({ name: 'map' })}
          aria-label="Ir para o início do Pernambuco Protege"
        >
          <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <rect width="36" height="36" rx="9" fill="#003b71" />
            <path d="M7 22 Q18 8 29 22" stroke="#f2b705" strokeWidth="3.5" fill="none" />
            <path d="M10 24 Q18 14 26 24" stroke="#c8432e" strokeWidth="2.5" fill="none" />
            <circle cx="18" cy="12" r="2.2" fill="#ffffff" />
            <rect x="6" y="25" width="24" height="5" rx="2" fill="#1b7a58" />
          </svg>
          <span>
            <span className="brand-title">Pernambuco Protege</span>
            <span className="brand-sub">LGPD • LAI • Privacidade</span>
          </span>
        </button>

        <nav className="main-nav" aria-label="Navegação principal">
          <button
            type="button"
            className={`nav-btn ${route.name === 'map' || route.name === 'mission' ? 'active' : ''}`}
            onClick={() => onNavigate({ name: 'map' })}
          >
            Desafios
          </button>
          <button
            type="button"
            className={`nav-btn ${route.name === 'badges' ? 'active' : ''}`}
            onClick={() => onNavigate({ name: 'badges' })}
          >
            Conquistas
          </button>
          <button
            type="button"
            className={`nav-btn ${route.name === 'glossary' ? 'active' : ''}`}
            onClick={() => onNavigate({ name: 'glossary' })}
          >
            Guia de Bolso{attentionCount > 0 ? ` (${attentionCount})` : ''}
          </button>
          <button
            type="button"
            className={`nav-btn ${route.name === 'privacy' ? 'active' : ''}`}
            onClick={() => onNavigate({ name: 'privacy' })}
          >
            Minha Privacidade
          </button>
        </nav>

        <div className="header-status">
          <select
            className="role-select"
            aria-label="Escolher seu papel na plataforma"
            value={activeRole}
            onChange={(e) => onChangeRole(e.target.value as Role)}
          >
            <option value="cidadao">🙋 Sou Cidadão(ã)</option>
            <option value="servidor">🏛️ Sou Servidor(a) de PE</option>
          </select>
          <span className="xp-pill" title={`Nível ${progress.level.level}: ${progress.level.title}`}>
            ⭐ {progress.totalXp} XP
          </span>
        </div>
      </div>
    </header>
  );
};
