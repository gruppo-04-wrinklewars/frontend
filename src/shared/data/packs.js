import { getAsset } from '../utils/getAsset'

/**
 * Pacchetti del negozio (regolamento, paragrafo 6).
 * Il Cassetto è "In arrivo" (modalità Acciacchi non attiva).
 */

export const packs = [
  {
    id: 'ricordi',
    name: 'Ricordi',
    price: 100,
    image: getAsset('packs/ricordi.png'),
    soon: false,
    content: [
      { icon: 'porcellana', label: '4 Porcellana' },
      { icon: 'argento', label: '1 Argento' },
    ],
  },
  {
    id: 'medaglie',
    name: 'Medaglie',
    price: 400,
    image: getAsset('packs/medaglie.png'),
    soon: false,
    content: [
      { icon: 'porcellana', label: '2 Porcellana' },
      { icon: 'argento', label: '2 Argento' },
      { icon: 'oro', label: '1 Oro' },
    ],
  },
  {
    id: 'reliquie',
    name: 'Reliquie',
    price: 1000,
    image: getAsset('packs/reliquie.png'),
    soon: false,
    content: [
      { icon: 'argento', label: '2 Argento' },
      { icon: 'oro', label: '2 Oro' },
      { icon: 'diamante', label: '1 Diamante' },
    ],
  },
  {
    id: 'cassetto',
    name: 'Cassetto',
    price: 100,
    image: getAsset('packs/cassetto.png'),
    soon: true,
    content: [
      { icon: 'pillola', label: '1 Rimedio' },
      { icon: 'pericolo', label: '1 Imprevisto' },
      { icon: 'orologio', label: '1 Cimelio' },
    ],
  },
]
