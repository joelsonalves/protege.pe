import React from 'react';
import { Mission } from '../types/game';

interface SceneArtworkProps {
  theme: Mission['sceneTheme'];
  compact?: boolean;
}

/**
 * Culturally evocative, lightweight inline SVG illustrations inspired by
 * Pernambuco landscapes and public spaces (Recife Antigo, Palácio, Agreste, Sertão).
 * Zero external requests, crisp at any DPI, WCAG-friendly contrast.
 */
export const SceneArtwork: React.FC<SceneArtworkProps> = ({ theme, compact = false }) => {
  const height = compact ? '132px' : '170px';

  switch (theme) {
    case 'expresso':
      return (
        <svg viewBox="0 0 600 180" width="100%" height={height} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cenário do Expresso Cidadão no Recife Antigo com casario colorido e mar azul">
          <defs>
            <linearGradient id="sky-recife" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e6ba8" />
              <stop offset="100%" stopColor="#89c4e8" />
            </linearGradient>
          </defs>
          <rect width="600" height="180" fill="url(#sky-recife)" />
          <circle cx="515" cy="42" r="24" fill="#ffd166" />
          {/* Mar do Marco Zero */}
          <rect y="138" width="600" height="42" fill="#0d4f82" />
          <path d="M0 148 Q75 140 150 148 T300 148 T450 148 T600 148" stroke="#5fb3e4" strokeWidth="3" fill="none" opacity="0.7" />
          {/* Casario colorido do Recife Antigo */}
          <rect x="30" y="68" width="68" height="72" fill="#d94e3b" />
          <polygon points="30,68 64,46 98,68" fill="#a83324" />
          <rect x="44" y="84" width="16" height="22" rx="8" fill="#fff6db" />
          <rect x="68" y="84" width="16" height="22" rx="8" fill="#fff6db" />

          <rect x="102" y="58" width="80" height="82" fill="#f2b705" />
          <rect x="116" y="74" width="18" height="26" rx="9" fill="#003b71" />
          <rect x="150" y="74" width="18" height="26" rx="9" fill="#003b71" />

          {/* Prédio Expresso Cidadão */}
          <rect x="195" y="48" width="210" height="92" rx="6" fill="#faf6ef" stroke="#003b71" strokeWidth="3" />
          <rect x="195" y="48" width="210" height="24" rx="4" fill="#003b71" />
          <text x="300" y="64" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="system-ui, sans-serif">
            EXPRESSO CIDADÃO • PE
          </text>
          <rect x="218" y="84" width="38" height="36" rx="3" fill="#b8d9f2" />
          <rect x="281" y="88" width="38" height="52" rx="3" fill="#1b7a58" />
          <rect x="344" y="84" width="38" height="36" rx="3" fill="#b8d9f2" />

          {/* Coqueiro */}
          <path d="M462 140 Q470 98 482 72" stroke="#6c4f3d" strokeWidth="7" fill="none" />
          <path d="M482 72 Q452 62 436 82" stroke="#1b7a58" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M482 72 Q510 58 530 76" stroke="#1b7a58" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M482 72 Q478 44 498 46" stroke="#25996f" strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'palacio':
      return (
        <svg viewBox="0 0 600 180" width="100%" height={height} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cenário do Palácio do Campo das Princesas e Secretaria Estadual no Recife">
          <defs>
            <linearGradient id="sky-palacio" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f3d6e" />
              <stop offset="100%" stopColor="#4f8bc2" />
            </linearGradient>
          </defs>
          <rect width="600" height="180" fill="url(#sky-palacio)" />
          {/* Rio Capibaribe */}
          <rect y="142" width="600" height="38" fill="#134e6f" />
          <rect y="132" width="600" height="12" fill="#e6dec8" />
          {/* Palácio neoclássico */}
          <rect x="120" y="54" width="360" height="80" fill="#f7e7ce" stroke="#b99c6b" strokeWidth="2" />
          <polygon points="220,54 300,24 380,54" fill="#d99b00" />
          <rect x="240" y="54" width="120" height="80" fill="#fff7e8" />
          {/* Colunas */}
          {[250, 275, 315, 340].map((cx) => (
            <rect key={cx} x={cx} y="58" width="10" height="76" fill="#dfd2bc" />
          ))}
          {/* Janelas */}
          {[142, 178, 402, 438].map((wx) => (
            <rect key={wx} x={wx} y="74" width="20" height="36" rx="10" fill="#003b71" />
          ))}
          {/* Bandeira estilizada */}
          <line x1="300" y1="10" x2="300" y2="26" stroke="#ffffff" strokeWidth="2.5" />
          <rect x="300" y="10" width="24" height="13" fill="#003b71" />
          <path d="M302 22 Q312 12 322 22" stroke="#f2b705" strokeWidth="2.5" fill="none" />
          {/* Jardins */}
          <circle cx="84" cy="126" r="22" fill="#1b7a58" />
          <circle cx="516" cy="126" r="22" fill="#1b7a58" />
        </svg>
      );

    case 'upa':
      return (
        <svg viewBox="0 0 600 180" width="100%" height={height} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cenário de Unidade de Pronto Atendimento (UPA) no Agreste pernambucano">
          <rect width="600" height="180" fill="#d7edf5" />
          {/* Colinas do Agreste */}
          <path d="M0 135 Q120 75 260 120 T600 110 L600 180 L0 180 Z" fill="#5da271" />
          <rect y="142" width="600" height="38" fill="#d8cfc0" />
          {/* Prédio da UPA */}
          <rect x="145" y="48" width="310" height="96" rx="8" fill="#ffffff" stroke="#003b71" strokeWidth="3" />
          <rect x="145" y="48" width="310" height="22" rx="6" fill="#c8432e" />
          <text x="300" y="63" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="system-ui, sans-serif">
            UPA 24h • AGRESTE DE PERNAMBUCO
          </text>
          {/* Cruz de saúde */}
          <rect x="172" y="88" width="28" height="10" rx="2" fill="#c8432e" />
          <rect x="181" y="79" width="10" height="28" rx="2" fill="#c8432e" />
          {/* Porta de vidro */}
          <rect x="268" y="84" width="64" height="60" rx="3" fill="#a8d5f0" stroke="#003b71" strokeWidth="2" />
          <line x1="300" y1="84" x2="300" y2="144" stroke="#003b71" strokeWidth="2" />
          {/* Janelas */}
          <rect x="364" y="88" width="64" height="30" rx="3" fill="#d5eaf8" />
        </svg>
      );

    case 'feira':
      return (
        <svg viewBox="0 0 600 180" width="100%" height={height} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cenário colorido da Feira de Caruaru com bandeirinhas e barracas">
          <defs>
            <linearGradient id="sky-feira" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f4a261" />
              <stop offset="100%" stopColor="#ffe8b6" />
            </linearGradient>
          </defs>
          <rect width="600" height="180" fill="url(#sky-feira)" />
          <circle cx="520" cy="40" r="22" fill="#fff3b0" />
          {/* Bandeirinhas juninas/culturais */}
          <path d="M0 32 Q300 62 600 32" stroke="#5c4033" strokeWidth="2" fill="none" />
          {[50, 110, 170, 230, 290, 350, 410, 470, 530].map((bx, i) => {
            const colors = ['#c8432e', '#003b71', '#1b7a58', '#d99b00'];
            return (
              <polygon
                key={bx}
                points={`${bx},40 ${bx + 26},42 ${bx + 13},62`}
                fill={colors[i % colors.length]}
              />
            );
          })}
          {/* Chão */}
          <rect y="138" width="600" height="42" fill="#d6b98c" />
          {/* Barracas da Feira */}
          <rect x="60" y="92" width="135" height="52" fill="#faf6ef" stroke="#8c5a32" strokeWidth="2" />
          <polygon points="50,92 127,68 205,92" fill="#c8432e" />
          <rect x="232" y="92" width="135" height="52" fill="#faf6ef" stroke="#8c5a32" strokeWidth="2" />
          <polygon points="222,92 299,68 377,92" fill="#003b71" />
          <rect x="404" y="92" width="135" height="52" fill="#faf6ef" stroke="#8c5a32" strokeWidth="2" />
          <polygon points="394,92 471,68 549,92" fill="#1b7a58" />
          {/* Artesanato de barro estilizado */}
          <ellipse cx="110" cy="128" rx="14" ry="10" fill="#b85d19" />
          <ellipse cx="145" cy="128" rx="12" ry="9" fill="#c97435" />
          <ellipse cx="300" cy="128" rx="16" ry="10" fill="#d99b00" />
        </svg>
      );

    case 'escola':
      return (
        <svg viewBox="0 0 600 180" width="100%" height={height} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cenário de Escola Estadual no Sertão de Pernambuco com mandacaru e sol">
          <defs>
            <linearGradient id="sky-sertao" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d97724" />
              <stop offset="100%" stopColor="#fce3b6" />
            </linearGradient>
          </defs>
          <rect width="600" height="180" fill="url(#sky-sertao)" />
          <circle cx="96" cy="46" r="28" fill="#fff1a8" />
          <rect y="138" width="600" height="42" fill="#c97a3a" />
          {/* Mandacaru */}
          <rect x="505" y="76" width="14" height="66" rx="7" fill="#1b7a58" />
          <path d="M505 104 H486 V84" stroke="#1b7a58" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M519 96 H538 V78" stroke="#1b7a58" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {/* Escola Estadual */}
          <rect x="155" y="64" width="280" height="78" rx="4" fill="#fffaf0" stroke="#7c471f" strokeWidth="2.5" />
          <polygon points="145,66 295,34 445,66" fill="#b85d19" />
          <rect x="200" y="74" width="190" height="20" rx="3" fill="#003b71" />
          <text x="295" y="88" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="system-ui, sans-serif">
            ESCOLA ESTADUAL • GRE SERTÃO
          </text>
          <rect x="275" y="102" width="40" height="40" fill="#1b7a58" />
          <rect x="180" y="104" width="44" height="24" rx="2" fill="#a8d5f0" />
          <rect x="366" y="104" width="44" height="24" rx="2" fill="#a8d5f0" />
        </svg>
      );

    case 'ouvidoria':
      return (
        <svg viewBox="0 0 600 180" width="100%" height={height} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cenário da Orla do Rio São Francisco em Petrolina e Ouvidoria Cidadã">
          <defs>
            <linearGradient id="sky-sf" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b5e8a" />
              <stop offset="100%" stopColor="#f5c989" />
            </linearGradient>
          </defs>
          <rect width="600" height="180" fill="url(#sky-sf)" />
          <circle cx="490" cy="48" r="24" fill="#ffe082" />
          {/* Rio São Francisco */}
          <rect y="122" width="600" height="58" fill="#15658c" />
          <path d="M0 144 Q80 136 160 144 T320 144 T480 144 T600 144" stroke="#8ad2f0" strokeWidth="2.5" fill="none" />
          {/* Ponte Presidente Dutra estilizada */}
          <path d="M40 122 Q150 66 260 122" stroke="#faf6ef" strokeWidth="5" fill="none" />
          <path d="M260 122 Q370 66 480 122" stroke="#faf6ef" strokeWidth="5" fill="none" />
          <line x1="0" y1="118" x2="600" y2="118" stroke="#e2d9c8" strokeWidth="6" />
          {/* Selo Transparência */}
          <circle cx="300" cy="64" r="32" fill="#003b71" stroke="#f2b705" strokeWidth="3" />
          <text x="300" y="61" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="system-ui, sans-serif">LAI • PE</text>
          <text x="300" y="75" textAnchor="middle" fill="#ffd166" fontSize="9" fontWeight="bold" fontFamily="system-ui, sans-serif">OUVIDORIA</text>
        </svg>
      );

    case 'lai-lab':
      return (
        <svg viewBox="0 0 600 180" width="100%" height={height} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Laboratório de Triagem LAI e LGPD com documento tarjado">
          <rect width="600" height="180" fill="#0f3458" />
          <rect x="170" y="24" width="260" height="134" rx="8" fill="#faf6ef" />
          <rect x="192" y="42" width="130" height="12" rx="3" fill="#003b71" />
          <rect x="192" y="66" width="210" height="8" rx="2" fill="#cbd5e1" />
          <rect x="192" y="84" width="90" height="12" rx="2" fill="#1a2433" />
          <text x="292" y="94" fill="#c8432e" fontSize="10" fontWeight="bold" fontFamily="system-ui, sans-serif">TARJADO (LAI Art. 7º)</text>
          <rect x="192" y="108" width="190" height="8" rx="2" fill="#cbd5e1" />
          <rect x="192" y="126" width="150" height="8" rx="2" fill="#cbd5e1" />
          <circle cx="430" cy="134" r="24" fill="#1b7a58" stroke="#ffffff" strokeWidth="3" />
          <text x="430" y="139" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">✓</text>
        </svg>
      );

    case 'golpe-lab':
    default:
      return (
        <svg viewBox="0 0 600 180" width="100%" height={height} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Laboratório Detector de Golpes Digitais">
          <rect width="600" height="180" fill="#1b2a41" />
          <rect x="210" y="20" width="180" height="142" rx="16" fill="#ffffff" stroke="#d99b00" strokeWidth="3" />
          <rect x="224" y="38" width="152" height="22" rx="4" fill="#075e54" />
          <text x="300" y="53" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="system-ui, sans-serif">MENSAGEM SUSPEITA</text>
          <rect x="228" y="72" width="130" height="10" rx="3" fill="#e2e8f0" />
          <rect x="228" y="90" width="110" height="10" rx="3" fill="#e2e8f0" />
          <rect x="228" y="110" width="144" height="18" rx="4" fill="#fee2e2" />
          <text x="300" y="123" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="bold" fontFamily="system-ui, sans-serif">http://link-falso.vip</text>
          <circle cx="412" cy="56" r="26" fill="#c8432e" stroke="#ffffff" strokeWidth="3" />
          <text x="412" y="63" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="bold">!</text>
        </svg>
      );
  }
};
