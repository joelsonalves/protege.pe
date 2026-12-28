import { Mission } from '../types/game';
import { CIDADAO_LOTE_1 } from './missions/cidadaoLote1';
import { CIDADAO_LOTE_2 } from './missions/cidadaoLote2';
import { CIDADAO_LOTE_3 } from './missions/cidadaoLote3';
import { SERVIDOR_LOTE_1 } from './missions/servidorLote1';
import { SERVIDOR_LOTE_2 } from './missions/servidorLote2';
import { SERVIDOR_LOTE_3 } from './missions/servidorLote3';

/**
 * Catálogo modular de 50 missões 100% únicas (25 Cidadão + 25 Servidor = 150 desafios distintos).
 * Sem repetição de perguntas ou respostas; 4 opções equilibradas e embaralhadas; -20 XP em respostas de risco.
 */
export const MISSIONS: Mission[] = [
  ...CIDADAO_LOTE_1,
  ...CIDADAO_LOTE_2,
  ...CIDADAO_LOTE_3,
  ...SERVIDOR_LOTE_1,
  ...SERVIDOR_LOTE_2,
  ...SERVIDOR_LOTE_3,
];
