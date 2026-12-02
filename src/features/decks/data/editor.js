/**
 * Dati di esempio dell'editor dei mazzi (dal mockup).
 * I conteggi e i controlli sono fissi: la validazione verrà calcolata
 * secondo il regolamento (paragrafo 2) quando si collegherà la logica.
 */

// Carte possedute mostrate nell'editor: id del catalogo, copie nel mazzo, copie massime
export const slots = [
  { id: 7, count: 2, max: 2 },
  { id: 13, count: 0, max: 2 },
  { id: 15, count: 1, max: 1 },
  { id: 16, count: 0, max: 1 },
  { id: 2, count: 2, max: 2 },
  { id: 11, count: 0, max: 2 },
  { id: 14, count: 0, max: 2 },
  { id: 3, count: 1, max: 1 },
  { id: 10, count: 0, max: 2 },
  { id: 4, count: 0, max: 2 },
  { id: 12, count: 0, max: 1 },
  { id: 1, count: 0, max: 1 },
]


export const validation = {
  cards: { value: '14 / 20', progress: 70, state: 'danger' },
  weight: { value: '158 / 175', progress: 90, state: 'success' },
  factions: [
    { icon: 'saggi', label: 'Saggi', count: 5 },
    { icon: 'albero', label: 'Brontoloni', count: 4 },
    { icon: 'ancora', label: 'Nostalgici', count: 4 },
    { icon: 'punto-int', label: 'Smemorati', count: 4 },
  ],
  rarities: [
    { icon: 'porcellana', label: 'Porcellana', count: 9 },
    { icon: 'argento', label: 'Argento', count: 5 },
    { icon: 'oro', label: 'Oro', count: 3 },
    { icon: 'diamante', label: 'Diamante', count: 0 },
  ],
  checks: [
    { title: 'Peso entro il limite (≤ 175)', state: 'success' },
    { title: 'Copie per carta valide', state: 'success' },
    { title: 'Max 10 carte per fazione', state: 'success' },
    { title: '3 minime per completare il mazzo', state: 'danger' },
  ],
}
