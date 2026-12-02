/**
 * Carte possedute dall'utente (dati di esempio).
 * id: carta del catalogo · copies: copie possedute · favorite: nei preferiti
 */

export const ownedCards = [
  { id: 1, copies: 1, favorite: true },
  { id: 15, copies: 1, favorite: true },
  { id: 11, copies: 2, favorite: true },
  { id: 14, copies: 1, favorite: true },
  { id: 13, copies: 4, favorite: true },
  { id: 16, copies: 4, favorite: true },
  { id: 12, copies: 3, favorite: true },
  { id: 7, copies: 2, favorite: true },
  { id: 9, copies: 2, favorite: true },
  { id: 10, copies: 1, favorite: true },
  { id: 3, copies: 2, favorite: true },
  { id: 8, copies: 1, favorite: true },
  { id: 6, copies: 1, favorite: true },
  { id: 5, copies: 3, favorite: true },
  { id: 4, copies: 1, favorite: true },
  { id: 2, copies: 1, favorite: true },
]


// Opzioni dei menu a tendina (il filtro verrà collegato in seguito)
export const filters = {
  type: [
    { value: 'tutte', label: 'Tutte' },
    { value: 'anziani', label: 'Anziani' },
    { value: 'consumabili', label: 'Consumabili' },
  ],
  faction: [
    { value: 'tutte', label: 'Tutte' },
    { value: 'saggi', label: 'Saggi' },
    { value: 'brontoloni', label: 'Brontoloni' },
    { value: 'nostalgici', label: 'Nostalgici' },
    { value: 'smemorati', label: 'Smemorati' },
  ],
  rarity: [
    { value: 'tutte', label: 'Tutte' },
    { value: 'porcellana', label: 'Porcellana' },
    { value: 'argento', label: 'Argento' },
    { value: 'oro', label: 'Oro' },
    { value: 'diamante', label: 'Diamante' },
  ],
  sort: [
    { value: 'rarita', label: 'Rarità' },
    { value: 'nome', label: 'Nome' },
    { value: 'atk', label: 'ATK' },
    { value: 'hp', label: 'HP' },
    { value: 'peso', label: 'Peso' },
  ],
}
