import type { L } from '../i18n'
import type { QuizQ } from './videos'

// ---------- Bandiere: i 27 Paesi UE e i vicini ----------
export const flags: { e: string; it: string; en: string; eu?: boolean }[] = [
  { e: '🇦🇹', it: 'Austria', en: 'Austria', eu: true }, { e: '🇧🇪', it: 'Belgio', en: 'Belgium', eu: true },
  { e: '🇧🇬', it: 'Bulgaria', en: 'Bulgaria', eu: true }, { e: '🇭🇷', it: 'Croazia', en: 'Croatia', eu: true },
  { e: '🇨🇾', it: 'Cipro', en: 'Cyprus', eu: true }, { e: '🇨🇿', it: 'Cechia', en: 'Czechia', eu: true },
  { e: '🇩🇰', it: 'Danimarca', en: 'Denmark', eu: true }, { e: '🇪🇪', it: 'Estonia', en: 'Estonia', eu: true },
  { e: '🇫🇮', it: 'Finlandia', en: 'Finland', eu: true }, { e: '🇫🇷', it: 'Francia', en: 'France', eu: true },
  { e: '🇩🇪', it: 'Germania', en: 'Germany', eu: true }, { e: '🇬🇷', it: 'Grecia', en: 'Greece', eu: true },
  { e: '🇭🇺', it: 'Ungheria', en: 'Hungary', eu: true }, { e: '🇮🇪', it: 'Irlanda', en: 'Ireland', eu: true },
  { e: '🇮🇹', it: 'Italia', en: 'Italy', eu: true }, { e: '🇱🇻', it: 'Lettonia', en: 'Latvia', eu: true },
  { e: '🇱🇹', it: 'Lituania', en: 'Lithuania', eu: true }, { e: '🇱🇺', it: 'Lussemburgo', en: 'Luxembourg', eu: true },
  { e: '🇲🇹', it: 'Malta', en: 'Malta', eu: true }, { e: '🇳🇱', it: 'Paesi Bassi', en: 'Netherlands', eu: true },
  { e: '🇵🇱', it: 'Polonia', en: 'Poland', eu: true }, { e: '🇵🇹', it: 'Portogallo', en: 'Portugal', eu: true },
  { e: '🇷🇴', it: 'Romania', en: 'Romania', eu: true }, { e: '🇸🇰', it: 'Slovacchia', en: 'Slovakia', eu: true },
  { e: '🇸🇮', it: 'Slovenia', en: 'Slovenia', eu: true }, { e: '🇪🇸', it: 'Spagna', en: 'Spain', eu: true },
  { e: '🇸🇪', it: 'Svezia', en: 'Sweden', eu: true },
  { e: '🇳🇴', it: 'Norvegia', en: 'Norway' }, { e: '🇮🇸', it: 'Islanda', en: 'Iceland' },
  { e: '🇨🇭', it: 'Svizzera', en: 'Switzerland' }, { e: '🇱🇮', it: 'Liechtenstein', en: 'Liechtenstein' },
  { e: '🇬🇧', it: 'Regno Unito', en: 'United Kingdom' }, { e: '🇺🇦', it: 'Ucraina', en: 'Ukraine' },
  { e: '🇲🇩', it: 'Moldavia', en: 'Moldova' }, { e: '🇬🇪', it: 'Georgia', en: 'Georgia' },
  { e: '🇦🇱', it: 'Albania', en: 'Albania' }, { e: '🇲🇪', it: 'Montenegro', en: 'Montenegro' },
  { e: '🇷🇸', it: 'Serbia', en: 'Serbia' }, { e: '🇲🇰', it: 'Macedonia del Nord', en: 'North Macedonia' },
  { e: '🇧🇦', it: 'Bosnia ed Erzegovina', en: 'Bosnia and Herzegovina' }, { e: '🇹🇷', it: 'Turchia', en: 'Türkiye' },
  { e: '🇦🇩', it: 'Andorra', en: 'Andorra' }, { e: '🇲🇨', it: 'Monaco', en: 'Monaco' },
  { e: '🇸🇲', it: 'San Marino', en: 'San Marino' }, { e: '🇻🇦', it: 'Città del Vaticano', en: 'Vatican City' },
]

// ---------- Puzzle (immagini Open Access del Met, CC0): i pittori fiamminghi delle visite ----------
export const puzzles: { id: string; met: number; expect: string; title: L; artist: L; detail: L }[] = [
  {
    id: 'mietitori', met: 435809, expect: 'Harvesters',
    title: { it: 'I mietitori', en: 'The Harvesters' },
    artist: { it: 'Pieter Bruegel il Vecchio, 1565', en: 'Pieter Bruegel the Elder, 1565' },
    detail: { it: 'Bruegel visse gli ultimi anni a Bruxelles ed è sepolto nella chiesa di Notre-Dame de la Chapelle.', en: 'Bruegel spent his last years in Brussels and is buried in the church of Notre-Dame de la Chapelle.' },
  },
  {
    id: 'portinari', met: 437056, expect: 'Portinari',
    title: { it: 'Tommaso e Maria Portinari', en: 'Tommaso and Maria Portinari' },
    artist: { it: 'Hans Memling, c. 1470', en: 'Hans Memling, c. 1470' },
    detail: { it: 'Tommaso Portinari dirigeva a Bruges la filiale della banca dei Medici: un fiorentino nelle Fiandre, dipinto dal pittore di Bruges.', en: 'Tommaso Portinari ran the Medici bank’s branch in Bruges: a Florentine in Flanders, painted by Bruges’ own painter.' },
  },
  {
    id: 'van-eyck', met: 436282, expect: 'Last Judgment',
    title: { it: 'La Crocifissione e il Giudizio universale', en: 'The Crucifixion; The Last Judgment' },
    artist: { it: 'Jan van Eyck e bottega, c. 1436–1438', en: 'Jan van Eyck and workshop, c. 1436–1438' },
    detail: { it: 'Dello stesso pittore dell’Agnello mistico di Gand: guarda quanti personaggi minuscoli!', en: 'By the painter of Ghent’s Mystic Lamb: look how many tiny figures there are!' },
  },
]

// ---------- Metti la capitale sulla mappa ----------
export const mapPlaces: { id: string; name: L; lat: number; lon: number; note?: L }[] = [
  { id: 'vienna', name: { it: 'Vienna (Austria)', en: 'Vienna (Austria)' }, lat: 48.21, lon: 16.37 },
  { id: 'bruxelles', name: { it: 'Bruxelles (Belgio)', en: 'Brussels (Belgium)' }, lat: 50.85, lon: 4.35, note: { it: 'Sede di Commissione, Consiglio e di gran parte del lavoro del Parlamento.', en: 'Seat of the Commission, the Council and much of Parliament’s work.' } },
  { id: 'sofia', name: { it: 'Sofia (Bulgaria)', en: 'Sofia (Bulgaria)' }, lat: 42.70, lon: 23.32 },
  { id: 'zagabria', name: { it: 'Zagabria (Croazia)', en: 'Zagreb (Croatia)' }, lat: 45.81, lon: 15.98 },
  { id: 'nicosia', name: { it: 'Nicosia (Cipro)', en: 'Nicosia (Cyprus)' }, lat: 35.17, lon: 33.36 },
  { id: 'praga', name: { it: 'Praga (Cechia)', en: 'Prague (Czechia)' }, lat: 50.08, lon: 14.44 },
  { id: 'copenaghen', name: { it: 'Copenaghen (Danimarca)', en: 'Copenhagen (Denmark)' }, lat: 55.68, lon: 12.57 },
  { id: 'tallinn', name: { it: 'Tallinn (Estonia)', en: 'Tallinn (Estonia)' }, lat: 59.44, lon: 24.75 },
  { id: 'helsinki', name: { it: 'Helsinki (Finlandia)', en: 'Helsinki (Finland)' }, lat: 60.17, lon: 24.94 },
  { id: 'parigi', name: { it: 'Parigi (Francia)', en: 'Paris (France)' }, lat: 48.86, lon: 2.35 },
  { id: 'berlino', name: { it: 'Berlino (Germania)', en: 'Berlin (Germany)' }, lat: 52.52, lon: 13.40 },
  { id: 'atene', name: { it: 'Atene (Grecia)', en: 'Athens (Greece)' }, lat: 37.98, lon: 23.73 },
  { id: 'budapest', name: { it: 'Budapest (Ungheria)', en: 'Budapest (Hungary)' }, lat: 47.50, lon: 19.04 },
  { id: 'dublino', name: { it: 'Dublino (Irlanda)', en: 'Dublin (Ireland)' }, lat: 53.35, lon: -6.26 },
  { id: 'roma', name: { it: 'Roma (Italia)', en: 'Rome (Italy)' }, lat: 41.90, lon: 12.50, note: { it: 'Qui nel 1957 furono firmati i Trattati di Roma.', en: 'The Treaties of Rome were signed here in 1957.' } },
  { id: 'riga', name: { it: 'Riga (Lettonia)', en: 'Riga (Latvia)' }, lat: 56.95, lon: 24.11 },
  { id: 'vilnius', name: { it: 'Vilnius (Lituania)', en: 'Vilnius (Lithuania)' }, lat: 54.69, lon: 25.28 },
  { id: 'lussemburgo', name: { it: 'Lussemburgo', en: 'Luxembourg' }, lat: 49.61, lon: 6.13, note: { it: 'Sede della Corte di giustizia e del Segretariato del Parlamento.', en: 'Seat of the Court of Justice and of Parliament’s Secretariat.' } },
  { id: 'la-valletta', name: { it: 'La Valletta (Malta)', en: 'Valletta (Malta)' }, lat: 35.90, lon: 14.51 },
  { id: 'amsterdam', name: { it: 'Amsterdam (Paesi Bassi)', en: 'Amsterdam (Netherlands)' }, lat: 52.37, lon: 4.90 },
  { id: 'varsavia', name: { it: 'Varsavia (Polonia)', en: 'Warsaw (Poland)' }, lat: 52.23, lon: 21.01 },
  { id: 'lisbona', name: { it: 'Lisbona (Portogallo)', en: 'Lisbon (Portugal)' }, lat: 38.72, lon: -9.14 },
  { id: 'bucarest', name: { it: 'Bucarest (Romania)', en: 'Bucharest (Romania)' }, lat: 44.43, lon: 26.10 },
  { id: 'bratislava', name: { it: 'Bratislava (Slovacchia)', en: 'Bratislava (Slovakia)' }, lat: 48.15, lon: 17.11 },
  { id: 'lubiana', name: { it: 'Lubiana (Slovenia)', en: 'Ljubljana (Slovenia)' }, lat: 46.06, lon: 14.51 },
  { id: 'madrid', name: { it: 'Madrid (Spagna)', en: 'Madrid (Spain)' }, lat: 40.42, lon: -3.70 },
  { id: 'stoccolma', name: { it: 'Stoccolma (Svezia)', en: 'Stockholm (Sweden)' }, lat: 59.33, lon: 18.07 },
  { id: 'strasburgo', name: { it: 'Strasburgo (sede del Parlamento)', en: 'Strasbourg (seat of Parliament)' }, lat: 48.58, lon: 7.75, note: { it: 'Qui si tengono le sessioni plenarie mensili del Parlamento Europeo.', en: 'The European Parliament’s monthly plenary sessions are held here.' } },
  { id: 'francoforte', name: { it: 'Francoforte (Banca centrale europea)', en: 'Frankfurt (European Central Bank)' }, lat: 50.11, lon: 8.68 },
]

// ---------- Quiz: il Parlamento Europeo e l'UE (dati verificati a dicembre 2026) ----------
export const euQuiz: QuizQ[] = [
  {
    q: { it: 'Quanti Paesi fanno parte dell’Unione Europea?', en: 'How many countries are in the European Union?' },
    options: [{ it: '25', en: '25' }, { it: '27', en: '27' }, { it: '28', en: '28' }],
    answer: 1,
    why: { it: 'Erano 28 fino all’uscita del Regno Unito, il 31 gennaio 2020.', en: 'There were 28 until the United Kingdom left on 31 January 2020.' },
  },
  {
    q: { it: 'Quanti deputati ha il Parlamento Europeo eletto nel 2024?', en: 'How many MEPs does the Parliament elected in 2024 have?' },
    options: [{ it: '705', en: '705' }, { it: '720', en: '720' }, { it: '751', en: '751' }],
    answer: 1,
    why: { it: '15 in più rispetto alla legislatura precedente.', en: '15 more than in the previous term.' },
  },
  {
    q: { it: 'Ogni quanti anni si vota per il Parlamento Europeo?', en: 'How often are European Parliament elections held?' },
    options: [{ it: 'Ogni 4 anni', en: 'Every 4 years' }, { it: 'Ogni 5 anni', en: 'Every 5 years' }, { it: 'Ogni 7 anni', en: 'Every 7 years' }],
    answer: 1,
    why: { it: 'Le prime elezioni dirette si sono tenute nel 1979.', en: 'The first direct elections were held in 1979.' },
  },
  {
    q: { it: 'Quale Paese elegge più deputati europei?', en: 'Which country elects the most MEPs?' },
    options: [{ it: 'Francia', en: 'France' }, { it: 'Italia', en: 'Italy' }, { it: 'Germania', en: 'Germany' }],
    answer: 2,
    why: { it: 'La Germania ne elegge 96; i Paesi più piccoli (Malta, Lussemburgo, Cipro) 6.', en: 'Germany elects 96; the smallest countries (Malta, Luxembourg, Cyprus) elect 6.' },
  },
  {
    q: { it: 'Quante sono le lingue ufficiali dell’UE?', en: 'How many official EU languages are there?' },
    options: [{ it: '12', en: '12' }, { it: '24', en: '24' }, { it: '27', en: '27' }],
    answer: 1,
    why: { it: 'In Parlamento ogni deputato può parlare nella propria lingua: gli interpreti traducono in tempo reale.', en: 'In Parliament every MEP may speak their own language: interpreters translate in real time.' },
  },
  {
    q: { it: 'In quali tre città lavora il Parlamento Europeo?', en: 'In which three cities does the European Parliament work?' },
    options: [
      { it: 'Bruxelles, Strasburgo, Lussemburgo', en: 'Brussels, Strasbourg, Luxembourg' },
      { it: 'Bruxelles, Roma, Parigi', en: 'Brussels, Rome, Paris' },
      { it: 'Strasburgo, Francoforte, L’Aia', en: 'Strasbourg, Frankfurt, The Hague' },
    ],
    answer: 0,
    why: { it: 'Plenarie a Strasburgo, commissioni e gruppi a Bruxelles, Segretariato a Lussemburgo.', en: 'Plenaries in Strasbourg, committees and groups in Brussels, the Secretariat in Luxembourg.' },
  },
  {
    q: { it: 'Chi propone le nuove leggi europee?', en: 'Who proposes new EU laws?' },
    options: [{ it: 'La Commissione europea', en: 'The European Commission' }, { it: 'La Corte di giustizia', en: 'The Court of Justice' }, { it: 'La Banca centrale europea', en: 'The European Central Bank' }],
    answer: 0,
    why: { it: 'Poi Parlamento e Consiglio le discutono, le modificano e le approvano insieme.', en: 'Then Parliament and the Council debate, amend and adopt them together.' },
  },
  {
    q: { it: 'Nella procedura legislativa ordinaria, chi approva le leggi insieme al Parlamento?', en: 'In the ordinary legislative procedure, who adopts laws together with Parliament?' },
    options: [
      { it: 'Il Consiglio dell’UE (i ministri dei governi)', en: 'The Council of the EU (government ministers)' },
      { it: 'Il Consiglio d’Europa', en: 'The Council of Europe' },
      { it: 'Le Nazioni Unite', en: 'The United Nations' },
    ],
    answer: 0,
    why: { it: 'Attenzione: il Consiglio d’Europa, con sede a Strasburgo, è un’organizzazione diversa dall’UE.', en: 'Careful: the Council of Europe, based in Strasbourg, is a different organisation from the EU.' },
  },
  {
    q: { it: 'Quanti deputati servono, come minimo, per formare un gruppo politico?', en: 'What is the minimum number of MEPs needed to form a political group?' },
    options: [{ it: '10, da un solo Paese', en: '10, from one country' }, { it: '23, da almeno 7 Paesi', en: '23, from at least 7 countries' }, { it: '50, da almeno 10 Paesi', en: '50, from at least 10 countries' }],
    answer: 1,
    why: { it: 'I deputati si siedono per gruppo politico, non per nazionalità.', en: 'MEPs sit by political group, not by nationality.' },
  },
  {
    q: { it: 'Quanti Paesi usano l’euro nel 2026?', en: 'How many countries use the euro in 2026?' },
    options: [{ it: '19', en: '19' }, { it: '21', en: '21' }, { it: '27', en: '27' }],
    answer: 1,
    why: { it: 'L’ultima ad entrare è stata la Bulgaria, il 1° gennaio 2026.', en: 'The latest to join was Bulgaria, on 1 January 2026.' },
  },
  {
    q: { it: 'Che cosa si festeggia il 9 maggio, Festa dell’Europa?', en: 'What is celebrated on 9 May, Europe Day?' },
    options: [
      { it: 'La Dichiarazione Schuman del 1950', en: 'The Schuman Declaration of 1950' },
      { it: 'La caduta del Muro di Berlino', en: 'The fall of the Berlin Wall' },
      { it: 'La nascita dell’euro', en: 'The birth of the euro' },
    ],
    answer: 0,
    why: { it: 'Robert Schuman propose di mettere in comune carbone e acciaio: il primo passo verso l’UE.', en: 'Robert Schuman proposed pooling coal and steel: the first step towards the EU.' },
  },
  {
    q: { it: 'Quali sono i sei Paesi fondatori?', en: 'Which are the six founding countries?' },
    options: [
      { it: 'Belgio, Francia, Germania, Italia, Lussemburgo, Paesi Bassi', en: 'Belgium, France, Germany, Italy, Luxembourg, Netherlands' },
      { it: 'Francia, Germania, Italia, Spagna, Regno Unito, Belgio', en: 'France, Germany, Italy, Spain, United Kingdom, Belgium' },
      { it: 'Austria, Francia, Germania, Italia, Svizzera, Belgio', en: 'Austria, France, Germany, Italy, Switzerland, Belgium' },
    ],
    answer: 0,
    why: { it: 'Firmarono i Trattati di Roma nel 1957.', en: 'They signed the Treaties of Rome in 1957.' },
  },
  {
    q: { it: 'Perché le stelle della bandiera europea sono 12?', en: 'Why are there 12 stars on the European flag?' },
    options: [
      { it: 'Erano i Paesi membri nel 1957', en: 'They were the member states in 1957' },
      { it: 'Il 12 è simbolo di completezza e armonia', en: '12 is a symbol of completeness and harmony' },
      { it: 'Sono i mesi dell’anno', en: 'They are the months of the year' },
    ],
    answer: 1,
    why: { it: 'Il numero non cambia quando entrano nuovi Paesi.', en: 'The number doesn’t change when new countries join.' },
  },
  {
    q: { it: 'Qual è il motto dell’Unione Europea?', en: 'What is the motto of the European Union?' },
    options: [{ it: 'Liberté, égalité, fraternité', en: 'Liberté, égalité, fraternité' }, { it: 'Unita nella diversità', en: 'United in diversity' }, { it: 'L’unione fa la forza', en: 'Unity makes strength' }],
    answer: 1,
    why: { it: '“L’unione fa la forza” è invece il motto del Belgio!', en: '“Unity makes strength” is Belgium’s motto!' },
  },
  {
    q: { it: 'Qual è l’inno europeo?', en: 'What is the European anthem?' },
    options: [{ it: 'L’Inno alla gioia di Beethoven', en: 'Beethoven’s Ode to Joy' }, { it: 'Il Va’ pensiero di Verdi', en: 'Verdi’s Va’ pensiero' }, { it: 'La Marsigliese', en: 'La Marseillaise' }],
    answer: 0,
    why: { it: 'È la melodia della Nona sinfonia, senza parole, per non favorire nessuna lingua.', en: 'It is the tune from the Ninth Symphony, without words, so as not to favour any language.' },
  },
  {
    q: { it: 'Come si chiama il premio per la libertà di pensiero assegnato dal Parlamento Europeo?', en: 'What is the European Parliament’s prize for freedom of thought called?' },
    options: [{ it: 'Premio Nobel', en: 'Nobel Prize' }, { it: 'Premio Sacharov', en: 'Sakharov Prize' }, { it: 'Premio Carlo Magno', en: 'Charlemagne Prize' }],
    answer: 1,
    why: { it: 'Dal 1988, dedicato al fisico e dissidente sovietico Andrej Sacharov.', en: 'Since 1988, named after the Soviet physicist and dissident Andrei Sakharov.' },
  },
]
