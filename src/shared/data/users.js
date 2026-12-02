import { getAsset } from '../utils/getAsset'

/**
 * Utente collegato e giocatori di esempio (dati del mockup).
 * Gli avatar sono gli stili avatar/* di Figma, in public/images/avatars.
 */

export const currentUser = {
  firstName: 'Fausto',
  lastName: 'Massimi',
  nickname: 'F4usto',
  email: 'faustomax@gmail.com',
  avatar: getAsset('avatars/fausto.png'),
  credits: 450,
}


export const players = {
  genna94: { nickname: 'GENNA94', avatar: getAsset('avatars/gennara.png') },
  lucapiola: { nickname: 'LUCA.PIOLA', avatar: getAsset('avatars/luca.png') },
  goat4lbei: { nickname: 'GOAT4LBEI', avatar: getAsset('avatars/gino.png') },
  assunta: { nickname: 'ASSUNTA.FRASSI', avatar: getAsset('avatars/assunta.png') },
  maryyx: { nickname: 'MARYYX', avatar: getAsset('avatars/maria.png') },
  faustin: { nickname: 'FAUSTIN_', avatar: getAsset('avatars/fausto.png') },
  ziogino: { nickname: 'ZioGino', avatar: getAsset('avatars/gino.png') },
}
