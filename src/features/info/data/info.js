/**
 * Testi delle pagine informative (dal mockup Figma).
 * Le risposte delle FAQ e il glossario sono in parte provvisori.
 */

export const infoPages = [
  { to: '/informazioni/faq', title: 'FAQ', description: 'Le risposte alle domande più frequenti', icon: 'domanda' },
  { to: '/informazioni/contatti', title: 'Contatti', description: 'Scrivici per qualsiasi domanda o necessità', icon: 'lettera' },
  { to: '/informazioni/privacy-policy', title: 'Privacy Policy', description: 'Come trattiamo e proteggiamo i tuoi dati', icon: 'lucchetto' },
  { to: '/informazioni/cookie', title: 'Cookie', description: 'Gestisci le tue preferenze sui cookie', icon: 'cookie' },
  { to: '/informazioni/glossario', title: 'Glossario', description: 'Il significato dei termini di gioco', icon: 'libro' },
]


export const faqs = [
  {
    question: 'Come apro i pacchetti di carte?',
    answer: 'Acquista i pacchetti dalla sezione Negozio. Successivamente vai alla pagina Home e aprili da lì. Le carte ottenute verranno automaticamente aggiunte alla tua collezione insieme alle altre.',
  },
  { question: 'Quali sono le rarità delle carte?', answer: 'Risposta alla domanda.' },
  { question: 'Come creo un mazzo?', answer: 'Risposta alla domanda.' },
  { question: 'Come funzionano gli scambi?', answer: 'Risposta alla domanda.' },
  { question: 'Come posso sfidare un altro giocatore?', answer: 'Risposta alla domanda.' },
  { question: 'Come recupero la password?', answer: 'Risposta alla domanda.' },
]


export const contactReasons = [
  { value: 'account', label: 'account' },
  { value: 'partite', label: 'partite' },
  { value: 'scambi', label: 'scambi' },
  { value: 'pacchetti', label: 'pacchetti' },
  { value: 'altro', label: 'altro' },
]


export const privacy = {
  updated: '18 gennaio 2026',
  intro: 'La presente Privacy Policy descrive come Wrinkle Wars tratta i dati personali degli utenti',
  clauses: [
    {
      title: 'Tipologie di dati raccolti',
      text: 'Durante l’utilizzo di Wrinkle Wars possiamo raccogliere alcune informazioni, come i dati di registrazione dell’account (ad esempio nome utente ed email), i dati di utilizzo del gioco, come partite, scambi e collezione, e le informazioni tecniche del dispositivo.',
    },
    {
      title: 'Finalità del trattamento',
      text: 'I dati raccolti possono essere utilizzati per permettere il funzionamento del gioco, gestire l’account, migliorare l’esperienza di gioco e fornire assistenza agli utenti, oltre a garantire la sicurezza dei servizi e prevenire utilizzi scorretti della piattaforma.',
    },
    {
      title: 'Conservazione dei dati',
      text: 'Conserviamo i dati per il tempo necessario alle finalità indicate, in conformità alla normativa applicabile. I tempi di conservazione possono variare in base alla tipologia di dato e alle esigenze di servizio, e al termine i dati vengono cancellati o resi anonimi.',
    },
    {
      title: 'Diritti dell’utente',
      text: 'In base alla normativa vigente, l’utente può esercitare alcuni diritti relativi ai propri dati personali, come l’accesso, la rettifica o la cancellazione, secondo le modalità indicate nella sezione Contatti. Ogni richiesta viene gestita nel più breve tempo possibile.',
    },
    {
      title: 'Modifiche alla presente informativa',
      text: 'La presente informativa può essere soggetta a modifiche. Le eventuali variazioni saranno pubblicate su questa pagina con l’indicazione della data di ultimo aggiornamento. Ti invitiamo a consultarla periodicamente per restare informato.',
    },
  ],
}


export const cookies = [
  { id: 'necessary', title: 'Cookie necessari', description: 'Indispensabili per il funzionamento del sito e del gioco.', icon: 'cookie' },
  { id: 'analytics', title: 'Cookie analitici', description: 'Ci aiutano a capire come viene usato il gioco per migliorarlo.', icon: 'ricerca' },
  { id: 'marketing', title: 'Cookie di marketing', description: 'Servono a mostrarti contenuti e offerte in linea con i tuoi interessi.', icon: 'negozio' },
]


// Testi provvisori: Peso, Round e Turno vanno riscritti secondo il regolamento
export const glossary = [
  {
    title: 'Statistiche delle carte',
    icon: 'collezione',
    entries: [
      { term: 'HP', icon: 'pillola', description: 'Indica la salute della carta, quando scende a zero la carta viene sconfitta.' },
      { term: 'ATK', icon: 'dentiera', description: 'Indica la forza d’attacco della carta. E’ il valore che infligge danno all’avversario.' },
    ],
  },
  {
    title: 'Collezione e mazzi',
    icon: 'mazzi',
    entries: [
      { term: 'Fazione', icon: 'albero', description: 'Gruppo di appartenenza della carta, utile per bonus e debolezze.' },
      { term: 'Rarità', icon: 'diamante', description: 'Livello di rarità della carta, come Porcellana, Argento, Oro o Diamante.' },
    ],
  },
  {
    title: 'Meccaniche di battaglia',
    icon: 'battaglia',
    entries: [
      { term: 'Punti Casa', icon: 'home', description: 'Rappresentano i punti vita del giocatore o della Casa di Riposo.' },
      { term: 'Peso', icon: 'bilancia', description: 'Valore usato da alcune regole o effetti speciali.' },
      { term: 'Round', icon: 'orologio', description: 'Una fase completa di gioco in cui i giocatori si alternano.' },
      { term: 'Turno', icon: 'guanto', description: 'Il momento in cui un giocatore compie le proprie azioni.' },
    ],
  },
]
