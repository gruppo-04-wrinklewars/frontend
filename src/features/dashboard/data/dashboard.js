/**
 * Dati di esempio della Dashboard (dal mockup).
 */

// Pacchetti acquistati e ancora da aprire
export const packsToOpen = [
  { id: 'ricordi', count: 1 },
  { id: 'medaglie', count: 2 },
  { id: 'reliquie', count: 1 },
  { id: 'cassetto', count: 0 },
]


// Settimana della streak di accesso (componente Figma "day")
// state: 'todo' | 'done' | 'streak' · line: 'empty' | 'half' | 'full'
export const week = [
  { day: 'Lun', state: 'done', line: 'full' },
  { day: 'Mar', state: 'done', line: 'full' },
  { day: 'Mer', state: 'done', line: 'full' },
  { day: 'Gio', state: 'streak', line: 'half' },
  { day: 'Ven', state: 'todo', line: 'empty' },
  { day: 'Sab', state: 'todo', line: 'empty' },
  { day: 'Dom', state: 'todo', line: 'empty' },
]


// Riepilogo giornaliero: i crediti sono il totale del giorno (battaglie + streak)
export const dailyStats = {
  bestStreak: 7,
  dailyCredits: 23,
  rewardedGames: 2,
  maxRewardedGames: 3,
}


// Carte trovate nel pacchetto aperto (id del catalogo)
export const openedCards = [7, 1, 3, 5, 13]
