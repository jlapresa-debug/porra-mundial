// Resultados reales de la Champions League 2026/27 — ÚNICA FUENTE DE VERDAD.
//
// Cómo se actualiza (agente programado 2x/día + verificación manual cuando
// se pide en el chat):
//   1. Tras cada jornada/partido, se busca el resultado en una fuente oficial
//      (UEFA.com / Wikipedia / agregadores) verificando con 2+ fuentes.
//   2. Se añade la entrada correspondiente aquí. El commit cita la fuente.
//   3. Vercel redespliega solo y el ranking se actualiza para todos.
//
// IMPORTANTE — eliminatorias: a diferencia de un Mundial, la Champions NO
// tiene cuadro fijo desde el play-off. Cada ronda se sortea de nuevo.
// Cuando la UEFA anuncie el sorteo de una ronda (play-off: feb 2027,
// octavos: tras el play-off, cuartos: tras octavos, semis: tras cuartos),
// hay que:
//   1. Añadir los partidos (ida y vuelta) a src/lib/matches.ts con los
//      equipos reales y las fechas oficiales.
//   2. Los resultados de esos partidos se registran aquí en KO_MATCH_RESULTS.

import type { TeamCode } from "./types";

// ───────────── FASE DE LIGA (144 partidos) ─────────────
// key = match.id (ej: "L1-AEK-LAS")
// value = goles del local y del visitante
export const LEAGUE_MATCH_RESULTS: Record<string, { home: number; away: number }> = {
  // ── Jornada 1 (8-9 sep 2026, verificado con ESPN + VAVEL/Sky Sports) ──
  "L1-AEK-LAS": { home: 1, away: 0 },
  "L1-BRU-AVL": { home: 2, away: 3 },
  "L1-DOR-VIL": { home: 3, away: 2 },
  "L1-POR-MCI": { home: 0, away: 2 },
  "L1-LIL-BET": { home: 2, away: 3 },
  "L1-RMA-INT": { home: 2, away: 1 },
  "L1-BAR-FEY": { home: 5, away: 1 },
  "L1-STU-VIK": { home: 3, away: 1 },
  "L1-LIV-ATM": { home: 2, away: 1 },
  "L1-PSG-SVK": { home: 6, away: 1 },
  "L1-SCP-GAL": { home: 3, away: 1 },
  "L1-NAP-ARS": { home: 0, away: 1 },
  "L1-FEN-ROM": { home: 1, away: 1 },
  "L1-PSV-SHK": { home: 1, away: 1 },
  "L1-COM-LEI": { home: 4, away: 1 },
  "L1-BAY-BOD": { home: 5, away: 0 },
  "L1-MUN-SAB": { home: 4, away: 0 },
  "L1-SLA-LEN": { home: 2, away: 3 },
  // Jornada 1 completa (18/18).

  // ── Jornada 2 (13 oct 2026, verificado con UEFA.com + CBS Sports + Paris Fans) ──
  "L2-LEN-SCP": { home: 0, away: 2 },
  "L2-SAB-SLA": { home: 2, away: 0 },
  "L2-ARS-LIL": { home: 3, away: 0 },
  "L2-ATM-MUN": { home: 2, away: 0 },
  "L2-INT-BRU": { home: 3, away: 4 },
  "L2-GAL-BAR": { home: 1, away: 4 },
  "L2-LEI-PSV": { home: 1, away: 0 },
  "L2-VIK-BAY": { home: 3, away: 3 },
  "L2-VIL-NAP": { home: 3, away: 1 },
  // J2 (14 oct 2026, verificado con ESPN + Sky Sports/VAVEL/Sofascore)
  "L2-FEY-COM": { home: 3, away: 2 },
  "L2-LAS-LIV": { home: 3, away: 6 },
  "L2-ROM-RMA": { home: 3, away: 4 },
  "L2-AVL-FEN": { home: 6, away: 0 },
  "L2-SHK-AEK": { home: 3, away: 1 },
  "L2-BOD-DOR": { home: 1, away: 0 },
  "L2-MCI-PSG": { home: 2, away: 4 },
  "L2-BET-POR": { home: 3, away: 2 },
  "L2-SVK-STU": { home: 0, away: 3 },
  // Jornada 2 completa (18/18).

  // ── Jornada 3 (20 oct 2026, verificado con ESPN/VAVEL/Sky Sports/Yahoo) ──
  "L3-FEN-SLA": { home: 2, away: 2 },
  "L3-SAB-DOR": { home: 1, away: 2 },
  "L3-ROM-SVK": { home: 4, away: 0 },
  "L3-POR-PSV": { home: 0, away: 1 },
  "L3-LIV-VIL": { home: 4, away: 3 },
  "L3-MCI-AEK": { home: 5, away: 1 },
  "L3-PSG-BAR": { home: 4, away: 2 },
  "L3-NAP-BOD": { home: 4, away: 3 },
  "L3-STU-ATM": { home: 1, away: 1 },
  // J3 (21 oct 2026, verificado con ESPN/Sky Sports/VAVEL/Sofascore)
  "L3-COM-MUN": { home: 4, away: 1 },
  "L3-LIL-GAL": { home: 2, away: 4 },
  "L3-AVL-VIK": { home: 3, away: 1 },
  "L3-BRU-LEN": { home: 3, away: 0 },
  "L3-BAY-ARS": { home: 2, away: 2 },
  "L3-INT-SHK": { home: 1, away: 0 },
  "L3-RMA-LEI": { home: 4, away: 1 },
  "L3-BET-FEY": { home: 1, away: 0 },
  "L3-SCP-LAS": { home: 2, away: 3 },
  // Jornada 3 completa (18/18).

  // ── Jornada 4 (3 nov 2026, verificado con ESPN/Sky Sports/VAVEL/ORF/AllFootball) ──
  "L4-SHK-SCP": { home: 0, away: 1 },
  "L4-GAL-STU": { home: 2, away: 0 },
  "L4-ATM-BAY": { home: 0, away: 2 },
  "L4-BAR-AVL": { home: 3, away: 0 },
  "L4-FEY-INT": { home: 0, away: 3 },
  "L4-BOD-LIL": { home: 0, away: 0 },
  "L4-LAS-SVK": { home: 4, away: 0 },
  "L4-MUN-ROM": { home: 3, away: 2 },
  "L4-VIL-PSG": { home: 0, away: 6 },
  // J4 (4 nov 2026, verificado con ESPN/Sky Sports/VAVEL/Sofascore)
  "L4-AEK-RMA": { home: 2, away: 3 },
  "L4-FEN-LIV": { home: 3, away: 2 },
  "L4-DOR-BET": { home: 2, away: 1 },
  "L4-POR-NAP": { home: 4, away: 1 },
  "L4-PSV-BRU": { home: 1, away: 2 },
  "L4-LEI-MCI": { home: 2, away: 3 },
  "L4-LEN-COM": { home: 1, away: 9 },
  "L4-SLA-ARS": { home: 1, away: 2 },
  "L4-VIK-SAB": { home: 4, away: 1 },
  // Jornada 4 completa (18/18).

  // ── Jornada 5 (24 nov 2026, verificado con ESPN/Sofascore/VAVEL/Sky Sports) ──
  "L5-BOD-LAS": { home: 1, away: 0 },
  "L5-GAL-AVL": { home: 1, away: 0 },
  "L5-ARS-DOR": { home: 1, away: 1 },
  "L5-COM-AEK": { home: 1, away: 0 },
  "L5-FEY-POR": { home: 0, away: 1 },
  "L5-MCI-NAP": { home: 2, away: 2 },
  "L5-LEI-LEN": { home: 3, away: 1 },
  "L5-RMA-PSV": { home: 5, away: 1 },
  "L5-SVK-BET": { home: 0, away: 2 },
  // J5 (25 nov 2026, verificado con ESPN/Sofascore/VAVEL/Flashscore)
  "L5-SAB-BAR": { home: 1, away: 4 },
  "L5-SLA-VIL": { home: 0, away: 1 },
  "L5-ATM-VIK": { home: 2, away: 0 },
  "L5-BRU-LIV": { home: 0, away: 3 },
  "L5-INT-STU": { home: 2, away: 0 },
  "L5-SHK-FEN": { home: 0, away: 1 },
  "L5-LIL-BAY": { home: 2, away: 1 },
  "L5-PSG-ROM": { home: 2, away: 2 },
  "L5-SCP-MUN": { home: 2, away: 2 },
  // Jornada 5 completa (18/18).

  // ── Jornada 6 (8 dic 2026, verificado con ESPN/VAVEL/CBS/Yahoo/Sky Sports) ──
  "L6-VIK-FEY": { home: 3, away: 2 },
  "L6-VIL-SAB": { home: 4, away: 2 },
  "L6-AEK-GAL": { home: 3, away: 3 },
  "L6-ROM-SCP": { home: 0, away: 0 },
  "L6-AVL-PSG": { home: 1, away: 1 },
  "L6-BAR-MCI": { home: 2, away: 1 },
  "L6-BAY-SLA": { home: 3, away: 5 },
  "L6-MUN-LEI": { home: 1, away: 1 },
  "L6-NAP-BRU": { home: 2, away: 1 },
  // J6 (9 dic 2026, verificado con ESPN/VAVEL/CBS/Al Jazeera/Sofascore)
  "L6-BET-COM": { home: 0, away: 0 },
  "L6-SVK-SHK": { home: 0, away: 3 },
  "L6-ARS-RMA": { home: 2, away: 4 },
  "L6-DOR-INT": { home: 2, away: 1 },
  "L6-LAS-FEN": { home: 2, away: 2 },
  "L6-LIV-POR": { home: 1, away: 2 },
  "L6-PSV-ATM": { home: 1, away: 1 },
  "L6-LEN-BOD": { home: 4, away: 0 },
  "L6-STU-LIL": { home: 0, away: 1 },
  // Jornada 6 completa (18/18).
};

// ───────────── ELIMINATORIAS (play-off, octavos, cuartos, semis, final) ─────────────
// key = match.id de cada partido de ida/vuelta (o "FINAL")
export const KO_MATCH_RESULTS: Record<
  string,
  { home: number; away: number; penalties?: { home: number; away: number } }
> = {
  // Se rellena a partir de febrero de 2027 (play-off).
};

// ───────────── APUESTAS GENERALES ─────────────
// Se rellena al terminar el torneo (final: 5 de junio de 2027).
export const TOURNAMENT_OUTCOME: {
  champion?: TeamCode;
  runnerUp?: TeamCode;
  topScorer?: string;
} = {};

// ───────────── METADATOS ─────────────
export const RESULTS_LAST_UPDATE = {
  iso: "2026-12-10T00:00:00Z",
  by: "Claude (actualización manual pedida en chat)",
  source: "UEFA.com + CBS Sports + ESPN/VAVEL (verificado con 2+ fuentes por partido)",
};
