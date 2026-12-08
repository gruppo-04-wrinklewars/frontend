
import { getAsset } from '../utils/getAsset'

/**
 * Catalogo dei 65 anziani (da anziani.csv).
 * Dati statici: verranno sostituiti dalle API del backend.
 * Le immagini sono in public/images/cards.
 * Convenzione immagini: numero-nome.png
 */

export const cards = [
  {
    id: 1,
    name: 'Gustavo',
    nickname: 'Il Barometro',
    faction: 'saggi',
    rarity: 'porcellana',
    atk: 3,
    hp: 6,
    weight: 9,
    image: getAsset('cards/1-gustavo.png'),
  },
  {
    id: 2,
    name: 'Pia',
    nickname: 'Santi in Calendario',
    faction: 'saggi',
    rarity: 'porcellana',
    atk: 3,
    hp: 6,
    weight: 9,
    image: getAsset('cards/2-pia.png'),
  },
  {
    id: 3,
    name: 'Osvaldo',
    nickname: 'Il Potatore',
    faction: 'saggi',
    rarity: 'porcellana',
    atk: 3,
    hp: 5,
    weight: 8,
    image: getAsset('cards/3-osvaldo.png'),
  },
  {
    id: 4,
    name: 'Berta',
    nickname: 'Dama a Occhi Chiusi',
    faction: 'saggi',
    rarity: 'porcellana',
    atk: 3,
    hp: 6,
    weight: 9,
    image: getAsset('cards/4-berta.png'),
  },
  {
    id: 5,
    name: 'Fiorenzo',
    nickname: 'Il Tutorial',
    faction: 'saggi',
    rarity: 'porcellana',
    atk: 3,
    hp: 5,
    weight: 8,
    image: getAsset('cards/5-fiorenzo.png'),
  },
  {
    id: 6,
    name: 'Ines',
    nickname: 'Pesa-Tutto',
    faction: 'saggi',
    rarity: 'porcellana',
    atk: 3,
    hp: 6,
    weight: 9,
    image: getAsset('cards/6-ines.png'),
  },
  {
    id: 7,
    name: 'Ruggero',
    nickname: "L'Orologiaio Ostinato",
    faction: 'saggi',
    rarity: 'porcellana',
    atk: 3,
    hp: 6,
    weight: 9,
    image: getAsset('cards/7-ruggero.png'),
  },
  {
    id: 8,
    name: 'Maddalena',
    nickname: 'Voce di Sottofondo',
    faction: 'saggi',
    rarity: 'porcellana',
    atk: 3,
    hp: 5,
    weight: 8,
    image: getAsset('cards/8-maddalena.png'),
  },
  {
    id: 9,
    name: 'Notaio Cesare',
    nickname: 'Mille Firme',
    faction: 'saggi',
    rarity: 'argento',
    atk: 4,
    hp: 7,
    weight: 11,
    image: getAsset('cards/9-notaio.png'),
  },
  {
    id: 10,
    name: 'Maestra Elvira',
    nickname: 'Matita Rossa',
    faction: 'saggi',
    rarity: 'argento',
    atk: 4,
    hp: 7,
    weight: 11,
    image: getAsset('cards/10-elvira.png'),
  },
  {
    id: 11,
    name: 'Egidio',
    nickname: "L'Oracolo del Bar",
    faction: 'saggi',
    rarity: 'argento',
    atk: 4,
    hp: 7,
    weight: 11,
    image: getAsset('cards/11-egidio.png'),
  },
  {
    id: 12,
    name: 'Teodora',
    nickname: 'Rammendo',
    faction: 'saggi',
    rarity: 'argento',
    atk: 4,
    hp: 6,
    weight: 10,
    image: getAsset('cards/12-teodora.png'),
  },
  {
    id: 13,
    name: 'Dottor Aurelio',
    nickname: 'Il Diagnosta',
    faction: 'saggi',
    rarity: 'argento',
    atk: 4,
    hp: 7,
    weight: 11,
    image: getAsset('cards/13-aurelio.png'),
  },
  {
    id: 14,
    name: 'Contessa Lavinia',
    nickname: 'Proverbia',
    faction: 'saggi',
    rarity: 'oro',
    atk: 5,
    hp: 8,
    weight: 13,
    image: getAsset('cards/14-lavinia.png'),
  },
  {
    id: 15,
    name: 'Commendator Anselmo',
    nickname: 'Scacco Matto',
    faction: 'saggi',
    rarity: 'oro',
    atk: 6,
    hp: 7,
    weight: 13,
    image: getAsset('cards/15-anselmo.png'),
  },
]


/**
 * Restituisce una carta del catalogo dato il suo id.
 * @param {number} id
 * @returns {object | undefined}
 */
export function getCardById(id) {
  return cards.find((card) => card.id === id)
}
