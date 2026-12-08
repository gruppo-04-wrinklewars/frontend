/**
 * Testi della landing (da lore.md e regolamento.md).
 */

export const chapters =
[
  { number: '01', title: 'Le Terre Canute', image: 'banners/terrecanute.png', imageAlt: 'Panorama Terre Canute', note: 'Un equilibrio fragile, custodito da una teca.', text: 'Tra la collina e il fiume, la vita scorre lenta tra il Bar Sport, le panchine del Parco dei Tigli e le partite a briscola. Da generazioni, la pace e minestra tiene unite le compagnie.' },
  { number: '02', title: 'La Teca del Circolo', image: 'banners/teca.png', imageAlt: 'Teca con Dentiere', note: 'Cinque reliquie. Una sola teca.', text: 'Nel salone del Circolo del Tramonto riposavano le Cinque Dentiere di Diamante. Finché brillavano insieme, le Terre Canute restavano in pace.' },
  { number: '03', title: 'La Notte della Tombola', image: 'banners/tombola.png', imageAlt: 'Tobola della Sera', note: 'Gli indizi portano a tutti. O a nessuno.', text: 'Durante una serata al Circolo salta la luce. Quando torna, la teca è aperta e i cinque cuscini di velluto sono vuoti. Sul posto restano una briciola, un bottone, un fazzoletto e un sacchetto del pane.' },
  { number: '04', title: 'Il Grande Interrogatorio', image: 'banners/interrogatorio.png', imageAlt: 'Interrogatorio Furto', note: 'Un cerchio di accuse. Nessuna confessione.', text: 'Le quattro compagnie si accusano a vicenda. I Saggi puntano il dito contro i Brontoloni, i Brontoloni contro i Nostalgici, i Nostalgici contro gli Smemorati e gli Smemorati contro i Saggi.' },
  { number: '05', title: 'Le Guerre delle Rughe', image: 'banners/fazioni.png', imageAlt: 'Guerra Anziani', note: 'Ora sei tu a dirigere una Casa.', text: 'La ricerca delle dentiere diventa un’indagine, poi una discussione e infine una guerra. Ogni compagnia si fortifica nella propria Casa di Riposo.' },
]

export const factionDetails =
[
  { id: 'saggi', description: 'Parlano piano e hanno un proverbio per ogni occasione.', motto: 'Piano piano si va lontano.' },
  { id: 'brontoloni', description: 'Brontolano sul pane, sul tempo e sulle mezze stagioni.', motto: 'Non ci sono più le mezze stagioni!' },
  { id: 'nostalgici', description: 'Custodiscono fotografie, dischi e ricordi di un tempo.', motto: 'Ai miei tempi...' },
  { id: 'smemorati', description: 'Entrano al Bar Sport ogni mattina come fosse la prima volta.', motto: 'Scusi, ci conosciamo?' },
]

export const stats =
[
  { value: 65, label: 'anziani da collezionare' },
  { value: 4, label: 'fazioni rivali' },
  { value: 15, label: 'carte consumabili' },
]

export const steps =
[
  { action: 'Componi', text: 'un mazzo da 15 a 20 anziani.' },
  { action: 'Sfida', text: 'un altro Direttore o accetta la sua richiesta.' },
  { action: 'Segui', text: 'ogni round e scopri il risultato finale.' },
]

export const rarityCounts = { porcellana: 30, argento: 20, oro: 10, diamante: 5 }

export const footerLinks =
[
  { to: '/informazioni', title: 'Informazioni' },
  { to: '/informazioni/faq', title: 'FAQ' },
  { to: '/informazioni/contatti', title: 'Contatti' },
  { to: '/informazioni/privacy-policy', title: 'Privacy' },
  { to: '/informazioni/cookie', title: 'Cookie' },
]
