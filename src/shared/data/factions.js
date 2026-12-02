/**
 * Fazioni e ciclo dei vantaggi (regolamento, paragrafo 1).
 * Chi è forte contro una fazione ottiene +1 ATK quando la affronta.
 */

export const factions = {
  saggi: {
    name: 'Saggi',
    icon: 'albero',
    strongAgainst: 'brontoloni',
    weakAgainst: 'smemorati',
  },
  brontoloni: {
    name: 'Brontoloni',
    icon: 'nuvola',
    strongAgainst: 'nostalgici',
    weakAgainst: 'saggi',
  },
  nostalgici: {
    name: 'Nostalgici',
    icon: 'ancora',
    strongAgainst: 'smemorati',
    weakAgainst: 'brontoloni',
  },
  smemorati: {
    name: 'Smemorati',
    icon: 'punto-int',
    strongAgainst: 'saggi',
    weakAgainst: 'nostalgici',
  },
}
