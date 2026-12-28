import React, { useEffect, useState } from 'react';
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
  const [menuOpen, setMenuOpen] = useState(false);

  // Fecha o menu ao pressionar Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (view: RouteView) => {
    setMenuOpen(false);
    onNavigate(view);
  };

  const handleRoleChange = (role: Role) => {
    setMenuOpen(false);
    onChangeRole(role);
  };

  const navItems: Array<{ label: string; view: RouteView; active: boolean }> = [
    {
      label: 'Desafios',
      view: { name: 'map' },
      active: route.name === 'map' || route.name === 'mission',
    },
    {
      label: 'Conquistas',
      view: { name: 'badges' },
      active: route.name === 'badges',
    },
    {
      label: `Glossário${attentionCount > 0 ? ` (${attentionCount})` : ''}`,
      view: { name: 'glossary', initialTab: 'terms' },
      active: route.name === 'glossary',
    },
    {
      label: 'Minha Privacidade',
      view: { name: 'privacy' },
      active: route.name === 'privacy',
    },
  ];

  return (
    <header className="site-header no-print">
      <div className="pe-ribbon" aria-hidden="true" />
      <div className="header-outer">
        <div className="header-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => handleNavClick({ name: 'map' })}
            aria-label="Ir para o início do Protege PE"
          >
            <svg width="38" height="38" viewBox="0 0 36 36" aria-hidden="true">
              <rect width="36" height="36" rx="10" fill="#1459b3" />
              <path d="M7 22 Q18 8 29 22" stroke="#f5a600" strokeWidth="3.5" fill="none" />
              <path d="M10 24 Q18 14 26 24" stroke="#e54d38" strokeWidth="2.5" fill="none" />
              <circle cx="18" cy="12" r="2.2" fill="#ffffff" />
              <rect x="6" y="25" width="24" height="5" rx="2" fill="#129463" />
            </svg>
            <span>
              <span className="brand-title">Protege PE</span>
              <span className="brand-sub">LGPD • LAI • ECA Digital</span>
            </span>
          </button>

          {/* Navegação Desktop */}
          <nav className="main-nav desktop-only" aria-label="Navegação principal">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`nav-btn ${item.active ? 'active' : ''}`}
                onClick={() => handleNavClick(item.view)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Controles à direita */}
          <div className="header-status">
            <select
              className="role-select desktop-only"
              aria-label="Escolher seu papel na plataforma"
              value={activeRole}
              onChange={(e) => handleRoleChange(e.target.value as Role)}
            >
              <option value="cidadao">🙋 Sou Cidadão(ã)</option>
              <option value="servidor">🏛️ Sou Servidor(a) de PE</option>
            </select>

            <span className="xp-pill" title={`Nível ${progress.level.level}: ${progress.level.title}`}>
              ⭐ {progress.totalXp} XP
            </span>

            {/* Botão Menu Sanduíche (visível em telas estreitas / celular) */}
            <button
              type="button"
              className={`hamburger-btn ${menuOpen ? 'open' : ''}`}
              aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </div>

        {/* Menu Sanduíche Aberto (Mobile / Tela Estreita) */}
        {menuOpen && (
          <div id="mobile-nav-drawer" className="mobile-drawer" role="region" aria-label="Menu móvel">
            <div className="mobile-drawer-role">
              <label htmlFor="mobile-role-select" className="mobile-role-label">
                Seu papel na plataforma:
              </label>
              <select
                id="mobile-role-select"
                className="role-select mobile-role-select"
                value={activeRole}
                onChange={(e) => handleRoleChange(e.target.value as Role)}
              >
                <option value="cidadao">🙋 Sou Cidadão(ã)</option>
                <option value="servidor">🏛️ Sou Servidor(a) de PE</option>
              </select>
            </div>

            <nav className="mobile-nav-list" aria-label="Navegação móvel">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={`mobile-nav-btn ${item.active ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.view)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
