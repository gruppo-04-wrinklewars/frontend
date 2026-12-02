/**
 * Dati di esempio degli scambi (dal mockup).
 */

// Carte doppie dell'utente: id del catalogo e copie possedute
export const duplicates = [
  { id: 7, copies: 3 },
  { id: 13, copies: 2 },
  { id: 14, copies: 2 },
  { id: 11, copies: 3 },
  { id: 4, copies: 4 },
  { id: 2, copies: 2 },
]


// Carte mostrate nelle colonne Offri / Chiedi del nuovo scambio, con quantità scelte
export const offerSlots = [
  { id: 7, count: 1 },
  { id: 13, count: 1 },
  { id: 14, count: 0 },
  { id: 11, count: 0 },
  { id: 4, count: 0 },
  { id: 3, count: 0 },
  { id: 2, count: 0 },
  { id: 1, count: 0 },
]

export const requestSlots = [
  { id: 7, count: 0 },
  { id: 13, count: 0 },
  { id: 14, count: 1 },
  { id: 11, count: 0 },
  { id: 4, count: 0 },
  { id: 3, count: 0 },
  { id: 2, count: 0 },
  { id: 1, count: 0 },
]
