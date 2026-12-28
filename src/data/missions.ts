import { Mission } from '../types/game';
import { CIDADAO_LOTE_1 } from './missions/cidadaoLote1';
import { CIDADAO_LOTE_2 } from './missions/cidadaoLote2';
import { CIDADAO_LOTE_3 } from './missions/cidadaoLote3';
import { SERVIDOR_LOTE_1 } from './missions/servidorLote1';
import { SERVIDOR_LOTE_2 } from './missions/servidorLote2';
import { SERVIDOR_LOTE_3 } from './missions/servidorLote3';
import { ECA_DIGITAL_MISSIONS } from './missions/ecaDigitalLote';

/**
 * Catálogo modular de 54 missões 100% únicas (27 Cidadão + 27 Servidor = 162 desafios distintos),
 * incluindo LGPD, LAI, Segurança Digital e ECA Digital (Lei nº 15.211/2025).
 */
export const MISSIONS: Mission[] = [
  ...CIDADAO_LOTE_1,
  ...CIDADAO_LOTE_2,
  ...CIDADAO_LOTE_3,
  ...ECA_DIGITAL_MISSIONS.filter((m) => m.role === 'cidadao'),
  ...SERVIDOR_LOTE_1,
  ...SERVIDOR_LOTE_2,
  ...SERVIDOR_LOTE_3,
  ...ECA_DIGITAL_MISSIONS.filter((m) => m.role === 'servidor'),
];
