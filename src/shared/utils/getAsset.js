/**
 * Tutte le immagini di src/assets (PNG e SVG), caricate da Vite in un colpo solo.
 * Le chiavi sono i percorsi relativi a questo file.
 */

const files = import.meta.glob('../../assets/**/*.{png,svg}', { eager: true, import: 'default' })



/**
 * Restituisce l'indirizzo di un'immagine di src/assets.
 * Se il file non esiste ritorna undefined e in sviluppo avvisa in console.
 * @param {string} path percorso dentro src/assets (es. 'icons/dashboard.png')
 * @returns {string|undefined}
 */


export function getAsset(path) {
  const file = files[`../../assets/${path}`]
  if (!file && import.meta.env.DEV) console.warn(`Immagine mancante: src/assets/${path}`)
  return file
}