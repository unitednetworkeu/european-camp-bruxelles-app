import type { Tour } from './types'
import { makeGeo } from './geo'

// Visita a piedi del centro di Gand: solo all'aperto, nessun biglietto.
// 2 ore nette ad anello: da Sint-Baafsplein (vicino alla fermata dei pullman di Bisdomplein) e ritorno.
const H = 380
const g = makeGeo({ n: 51.0610, s: 51.0518, w: 3.7150, e: 3.7290 }, H)

export const gand: Tour = {
  id: 'gand',
  kind: 'city',
  emoji: '🐉',
  name: { it: 'Gand', en: 'Ghent' },
  duration: { it: '2 ore nette a piedi · 11 tappe', en: '2 hours of walking and stops · 11 stops' },
  intro: {
    it: 'Un anello a piedi nel cuore di Gand: le tre torri, il Municipio dove nel 1576 le province dei Paesi Bassi firmarono un patto di unione, i moli delle corporazioni, il castello dei conti e la via dei graffiti. Tutto all’aperto, nessun biglietto. Le 2 ore sono il tempo netto: con le soste potete distribuirle su mezza giornata.',
    en: 'A walking loop through the heart of Ghent: the three towers, the Town Hall where in 1576 the provinces of the Low Countries signed a pact of union, the guild quays, the counts’ castle and graffiti alley. All outdoors, no tickets. The 2 hours are net time: with breaks you can spread them over half a day.',
  },
  entrance: { it: 'Partenza: Sint-Baafsplein, davanti alla cattedrale', en: 'Start: Sint-Baafsplein, in front of the cathedral' },
  roomSearch: true,
  searchHint: { it: 'Scrivi il nome della piazza o di cosa vedi (es. castello, drago, graffiti, Graslei)', en: 'Type the square or what you see (e.g. castle, dragon, graffiti, Graslei)' },
  floors: [
    {
      id: 'centro',
      label: { it: 'Centro storico', en: 'Old town' },
      h: H,
      zones: [],
      water: [
        g.path([[51.0518, 3.7202], [51.0530, 3.7205], [51.0538, 3.7208], [51.0549, 3.7207], [51.0559, 3.7211], [51.0566, 3.7214], [51.0572, 3.7223], [51.0576, 3.7238], [51.0578, 3.7252], [51.0583, 3.7266], [51.0592, 3.7280], [51.0600, 3.7290]]),
        g.path([[51.0568, 3.7213], [51.0574, 3.7206], [51.0581, 3.7199], [51.0591, 3.7185], [51.0602, 3.7166], [51.0608, 3.7155]]),
      ],
      route: g.path([
        [51.0531, 3.7264], [51.0536, 3.7251], [51.0543, 3.7255], [51.0541, 3.7238], [51.0542, 3.7225],
        [51.0538, 3.7209], [51.0546, 3.7203], [51.0556, 3.7205], [51.0560, 3.7213], [51.0565, 3.7218],
        [51.0570, 3.7210], [51.0577, 3.7213], [51.0585, 3.7222], [51.0581, 3.7240], [51.0571, 3.7256],
        [51.0562, 3.7252], [51.0552, 3.7246], [51.0542, 3.7258], [51.0533, 3.7263],
      ]),
      labels: [
        { text: { it: 'Leie', en: 'Leie' }, x: g.xy(51.0527, 3.7195).x - 6, y: g.xy(51.0527, 3.7195).y, water: true },
        { text: { it: 'Lieve', en: 'Lieve' }, x: g.xy(51.0596, 3.7166).x - 8, y: g.xy(51.0596, 3.7166).y, water: true },
        { text: { it: 'Korenmarkt', en: 'Korenmarkt' }, x: g.xy(51.0547, 3.7232).x, y: g.xy(51.0547, 3.7232).y },
        { text: { it: 'Vrijdagmarkt', en: 'Vrijdagmarkt' }, x: g.xy(51.0574, 3.7275).x, y: g.xy(51.0574, 3.7275).y },
        { text: { it: 'Graslei', en: 'Graslei' }, x: g.xy(51.0551, 3.7222).x + 4, y: g.xy(51.0551, 3.7222).y },
        { text: { it: 'Korenlei', en: 'Korenlei' }, x: g.xy(51.0551, 3.7193).x - 8, y: g.xy(51.0551, 3.7193).y },
        { text: { it: '🚌 Bisdomplein', en: '🚌 Bisdomplein' }, x: g.xy(51.0524, 3.7268).x, y: g.xy(51.0524, 3.7268).y + 6 },
      ],
    },
  ],
  stops: [
    {
      id: 'sint-baafs',
      galleries: ['sint-baafs', 'san bavone', 'st bavo', 'cattedrale', 'cathedral', 'agnello mistico', 'mystic lamb', 'polittico', 'altarpiece', 'van eyck', 'sint-baafsplein'],
      floor: 'centro',
      pin: g.pin(51.0530, 3.7266),
      minutes: 14,
      title: { it: 'La cattedrale di San Bavone', en: 'St Bavo’s Cathedral' },
      area: { it: 'Sint-Baafsplein (esterno)', en: 'Sint-Baafsplein (outside)' },
      directions: {
        it: 'Dalla fermata dei pullman di Bisdomplein camminate un minuto verso nord: la grande chiesa gotica con la torre massiccia è la cattedrale. Fermatevi sulla piazza, vicino al monumento con le due statue sedute.',
        en: 'From the Bisdomplein coach stop walk one minute north: the big Gothic church with the massive tower is the cathedral. Stop on the square, near the monument with the two seated statues.',
      },
      audio: {
        it: 'Benvenuti a Gand! Nel Medioevo questa era una delle città più grandi e ricche d’Europa, più grande di Londra, grazie alla lavorazione della lana. Siete davanti alla cattedrale di San Bavone, il santo patrono della città. Da qui vedete già le tre torri che sono il simbolo di Gand: la cattedrale, il Beffroi e la chiesa di San Nicola. Sono in fila, una dietro l’altra: le ritroveremo tutte e tre allineate da un ponte, più avanti.',
        en: 'Welcome to Ghent! In the Middle Ages this was one of the biggest and richest cities in Europe, bigger than London, thanks to the wool trade. You are in front of St Bavo’s Cathedral, named after the city’s patron saint. From here you can already see the three towers that are Ghent’s symbol: the cathedral, the Belfry and St Nicholas’ Church. They stand in a row, one behind the other: we will see all three lined up from a bridge later on.',
      },
      works: [
        {
          title: { it: 'L’Agnello mistico, il quadro più rubato della storia', en: 'The Mystic Lamb, the most stolen painting in history' },
          artist: { it: 'Hubert e Jan van Eyck', en: 'Hubert and Jan van Eyck' },
          date: '1432',
          note: { it: 'Il monumento sulla piazza ricorda i due fratelli pittori.', en: 'The monument on the square honours the two painter brothers.' },
          audio: {
            it: 'Le due statue sedute sulla piazza sono i fratelli Hubert e Jan van Eyck. Dentro la cattedrale è conservato il loro capolavoro: il Polittico dell’Agnello mistico, completato nel 1432. È un enorme altare fatto di pannelli dipinti che si aprono e si chiudono, con centinaia di personaggi, piante e gioielli dipinti con una precisione incredibile. È considerato uno dei quadri più importanti della storia dell’arte, e anche uno dei più rubati. Nel Cinquecento rischiò di essere bruciato dai protestanti iconoclasti. Napoleone ne fece portare alcuni pannelli a Parigi. Durante la Prima guerra mondiale alcuni pannelli finirono in Germania, e il trattato di Versailles impose di restituirli. Nel 1934 un ladro rubò il pannello dei Giudici giusti, che non è mai stato ritrovato: oggi al suo posto c’è una copia. E nella Seconda guerra mondiale i nazisti lo portarono via, finché i Monuments Men non lo ritrovarono in una miniera di sale in Austria, la stessa dove si trovava la Madonna di Michelangelo di Bruges. Un’opera d’arte che ha attraversato tutte le guerre d’Europa. La nostra visita è solo all’esterno, ma ora sapete che cosa si nasconde dietro queste mura.',
            en: 'The two seated statues on the square are the brothers Hubert and Jan van Eyck. Inside the cathedral is their masterpiece: the Ghent Altarpiece, the Adoration of the Mystic Lamb, completed in 1432. It is a huge altarpiece made of painted panels that open and close, with hundreds of figures, plants and jewels painted with incredible precision. It is considered one of the most important paintings in the history of art, and also one of the most stolen. In the sixteenth century it nearly burned at the hands of Protestant iconoclasts. Napoleon had some of its panels taken to Paris. During the First World War some panels ended up in Germany, and the Treaty of Versailles ordered their return. In 1934 a thief stole the Just Judges panel, which has never been found: today a copy hangs in its place. And in the Second World War the Nazis carried it off, until the Monuments Men found it in a salt mine in Austria, the same one that held Michelangelo’s Madonna from Bruges. A work of art that has lived through every one of Europe’s wars. Our tour is outdoors only, but now you know what is hidden behind these walls.',
          },
        },
        {
          title: { it: 'Carlo V, battezzato qui', en: 'Charles V, baptised here' },
          date: '1500',
          note: { it: 'L’imperatore “sul cui regno non tramontava mai il sole” nacque a Gand.', en: 'The emperor “on whose empire the sun never set” was born in Ghent.' },
          audio: {
            it: 'Nel 1500 in questa chiesa fu battezzato un bambino nato pochi giorni prima a Gand: Carlo d’Asburgo, che sarebbe diventato l’imperatore Carlo V. Da adulto avrebbe governato i Paesi Bassi, la Spagna, gran parte dell’Italia, il Sacro Romano Impero e le colonie americane: un impero così vasto che si diceva che “non vi tramontava mai il sole”. Carlo parlava francese e fiammingo fin da bambino e si sentiva legato alle Fiandre. Ma il rapporto con la sua città natale fu tutt’altro che tenero, come scoprirete al Beffroi.',
            en: 'In 1500 a baby born a few days earlier in Ghent was baptised in this church: Charles of Habsburg, who would become Emperor Charles V. As an adult he would rule the Low Countries, Spain, much of Italy, the Holy Roman Empire and the American colonies: an empire so vast that people said “the sun never set on it”. Charles spoke French and Flemish from childhood and felt attached to Flanders. But his relationship with his home town was anything but tender, as you will find out at the Belfry.',
          },
        },
      ],
      games: [
        {
          kind: 'quiz',
          questions: [
            {
              q: { it: 'Quale pannello dell’Agnello mistico non è mai stato ritrovato?', en: 'Which panel of the Mystic Lamb has never been found?' },
              options: [{ it: 'I Giudici giusti', en: 'The Just Judges' }, { it: 'Adamo ed Eva', en: 'Adam and Eve' }, { it: 'L’Agnello', en: 'The Lamb' }],
              answer: 0,
              why: { it: 'Fu rubato nel 1934: oggi c’è una copia.', en: 'It was stolen in 1934: a copy hangs there today.' },
            },
          ],
        },
      ],
    },
    {
      id: 'belfort',
      galleries: ['belfort', 'beffroi', 'belfry', 'drago', 'dragon', 'lakenhalle', 'mercato dei tessuti', 'cloth hall', 'mammelokker', 'carcere', 'prison', 'roland'],
      floor: 'centro',
      pin: g.pin(51.0537, 3.7248),
      minutes: 12,
      title: { it: 'Il Beffroi e il drago', en: 'The Belfry and the dragon' },
      area: { it: 'Belfort · Lakenhalle (esterno)', en: 'Belfort · Lakenhalle (outside)' },
      directions: {
        it: 'Dalla cattedrale guardate verso ovest: la torre con il drago dorato in cima è a pochi passi, lungo la piazza. Fermatevi davanti alla Lakenhalle, il lungo edificio gotico attaccato alla torre.',
        en: 'From the cathedral look west: the tower with the golden dragon on top is a few steps away along the square. Stop in front of the Lakenhalle, the long Gothic building attached to the tower.',
      },
      audio: {
        it: 'Il Beffroi di Gand è alto 91 metri ed è iniziato all’inizio del Trecento. Come a Bruges, era il simbolo dell’autonomia della città: custodiva i documenti dei privilegi, e dall’alto le sentinelle sorvegliavano Gand. Guardate la cima: c’è un drago dorato, il guardiano della città. Attaccata alla torre c’è la Lakenhalle, il mercato dei tessuti, dove si controllava la qualità dei panni di lana prima della vendita. La lana arrivava soprattutto dall’Inghilterra, veniva lavorata qui e i tessuti di Gand si vendevano in tutta Europa.',
        en: 'Ghent’s Belfry is 91 metres tall and was begun in the early fourteenth century. As in Bruges, it was the symbol of the city’s autonomy: it kept the documents of its privileges, and from the top watchmen guarded Ghent. Look at the top: there is a golden dragon, the city’s guardian. Attached to the tower is the Lakenhalle, the cloth hall, where the quality of woollen cloth was checked before sale. The wool came mostly from England, was worked here, and Ghent’s cloth was sold all over Europe.',
      },
      works: [
        {
          title: { it: 'La campana Roland e i “portatori di cappio”', en: 'The Roland bell and the “noose bearers”' },
          date: '1540',
          note: { it: 'Per questo gli abitanti di Gand si chiamano ancora “Stroppendragers”.', en: 'That is why Ghent’s people are still called “Stroppendragers”.' },
          audio: {
            it: 'La campana più famosa del Beffroi si chiamava Roland, e chiamava i cittadini alle armi in caso di pericolo o di rivolta. Nel 1539 Gand si ribellò contro le tasse richieste dal suo figlio più illustre, l’imperatore Carlo V, che aveva bisogno di denaro per le sue guerre. L’anno dopo Carlo arrivò in città con l’esercito e punì Gand in modo durissimo: tolse alla città molti dei suoi privilegi, fece togliere la campana Roland e costrinse i capi della città a sfilare davanti a lui scalzi, vestiti di bianco e con un cappio al collo, per chiedere perdono. Da allora gli abitanti di Gand sono soprannominati “Stroppendragers”, cioè portatori di cappio. Ma, invece di vergognarsene, ne hanno fatto un simbolo di orgoglio e di ribellione: durante le Gentse Feesten, la grande festa estiva della città, vedrete molte persone con un cordone intorno al collo. Un ultimo dettaglio: guardate il piccolo edificio sul lato della Lakenhalle con una scultura sopra la porta. È il Mammelokker, l’ingresso dell’antico carcere: la scultura racconta la storia di una figlia che salva il padre condannato a morire di fame in prigione.',
            en: 'The Belfry’s most famous bell was called Roland, and it called citizens to arms in times of danger or revolt. In 1539 Ghent rebelled against the taxes demanded by its most famous son, Emperor Charles V, who needed money for his wars. The following year Charles came to the city with his army and punished Ghent very harshly: he took away many of its privileges, had the Roland bell removed and forced the city’s leaders to parade before him barefoot, dressed in white and with a noose around their necks, to beg forgiveness. Ever since, Ghent’s people have been nicknamed “Stroppendragers”, noose bearers. But instead of being ashamed of it, they turned it into a symbol of pride and rebellion: during the Gentse Feesten, the city’s big summer festival, you will see many people wearing a cord around their necks. One last detail: look at the little building on the side of the Lakenhalle with a sculpture above the door. It is the Mammelokker, the entrance to the old prison: the sculpture tells the story of a daughter who saves her father, condemned to starve to death in jail.',
          },
        },
      ],
      games: [
        {
          kind: 'quiz',
          questions: [
            {
              q: { it: 'Che cosa c’è in cima al Beffroi di Gand?', en: 'What is on top of Ghent’s Belfry?' },
              options: [{ it: 'Un leone', en: 'A lion' }, { it: 'Un drago dorato', en: 'A golden dragon' }, { it: 'Un’aquila', en: 'An eagle' }],
              answer: 1,
              why: { it: 'È il guardiano della città.', en: 'It is the city’s guardian.' },
            },
            {
              q: { it: 'Perché i cittadini di Gand sono chiamati “Stroppendragers”?', en: 'Why are Ghent’s people called “Stroppendragers”?' },
              options: [
                { it: 'Perché vendevano corde', en: 'Because they sold rope' },
                { it: 'Per la punizione di Carlo V nel 1540', en: 'Because of Charles V’s punishment in 1540' },
                { it: 'Per una gara di tiro alla fune', en: 'Because of a tug-of-war contest' },
              ],
              answer: 1,
              why: { it: 'I capi della città dovettero sfilare con un cappio al collo.', en: 'The city’s leaders had to parade with a noose around their necks.' },
            },
          ],
        },
      ],
    },
    {
      id: 'stadhuis',
      galleries: ['stadhuis', 'municipio', 'town hall', 'city hall', 'botermarkt', 'pacificazione', 'pacification', 'hoogpoort'],
      floor: 'centro',
      pin: g.pin(51.0544, 3.7257),
      minutes: 12,
      title: { it: 'Il Municipio e la Pacificazione di Gand', en: 'The Town Hall and the Pacification of Ghent' },
      area: { it: 'Stadhuis · Botermarkt (esterno)', en: 'Stadhuis · Botermarkt (outside)' },
      directions: {
        it: 'Dal Beffroi girate a destra nella piazzetta Botermarkt: il Municipio è il grande edificio all’angolo con la Hoogpoort. Mettetevi all’angolo, così vedete entrambe le facciate.',
        en: 'From the Belfry turn right into the small Botermarkt square: the Town Hall is the big building on the corner with Hoogpoort. Stand at the corner so you can see both façades.',
      },
      audio: {
        it: 'Guardate bene questo edificio: sembra fatto da due palazzi diversi incollati insieme. Ed è proprio così. Il lato sulla Hoogpoort, pieno di pizzi di pietra, è in stile gotico fiammeggiante ed è stato iniziato all’inizio del Cinquecento. Poi i lavori si fermarono, per mancanza di soldi e per le guerre di religione, e il lato sul Botermarkt fu completato più tardi in stile rinascimentale, con colonne ordinate e regolari. Due epoche, due gusti, un solo municipio.',
        en: 'Take a good look at this building: it seems to be made of two different palaces stuck together. And that is exactly right. The side on Hoogpoort, covered in stone lacework, is in flamboyant Gothic style and was begun in the early sixteenth century. Then work stopped, for lack of money and because of the wars of religion, and the Botermarkt side was completed later in Renaissance style, with orderly, regular columns. Two eras, two tastes, one town hall.',
      },
      works: [
        {
          title: { it: 'La Pacificazione di Gand: un patto tra province', en: 'The Pacification of Ghent: a pact between provinces' },
          date: '8/11/1576',
          note: { it: 'Un’alleanza tra province diverse per la pace e la tolleranza: un antenato lontano dei trattati europei.', en: 'An alliance of different provinces for peace and tolerance: a distant ancestor of the European treaties.' },
          audio: {
            it: 'In questo municipio, l’8 novembre 1576, fu firmato un trattato molto importante per voi delegati: la Pacificazione di Gand. Il contesto: i Paesi Bassi, cioè più o meno gli attuali Belgio e Olanda, erano governati dal re di Spagna Filippo II, figlio di Carlo V. Il re voleva imporre il cattolicesimo con la forza e pesanti tasse, e le province del nord, in gran parte protestanti, si erano ribellate. Pochi giorni prima della firma, i soldati spagnoli, che non ricevevano lo stipendio da mesi, avevano saccheggiato Anversa, uccidendo migliaia di persone: la cosiddetta Furia spagnola. Sconvolte, le province del nord e del sud, cattoliche e protestanti, si sedettero allo stesso tavolo e firmarono un accordo. Si impegnavano a cacciare insieme le truppe straniere, a fermare le persecuzioni religiose e a risolvere le questioni comuni in un’assemblea, gli Stati Generali. L’unione durò poco, ma l’idea era rivoluzionaria: territori diversi per lingua e religione che mettono da parte le divisioni per difendere la pace e i diritti comuni, decidendo insieme. Vi ricorda qualcosa? Pensateci quando, al Parlamento Europeo, dovrete trovare un accordo con delegati di Paesi molto diversi dal vostro.',
            en: 'In this town hall, on 8 November 1576, a treaty was signed that matters a lot to you delegates: the Pacification of Ghent. The background: the Low Countries, roughly today’s Belgium and Netherlands, were ruled by King Philip II of Spain, son of Charles V. The king wanted to impose Catholicism by force along with heavy taxes, and the northern provinces, largely Protestant, had rebelled. A few days before the signing, Spanish soldiers who had not been paid for months sacked Antwerp, killing thousands of people: the so-called Spanish Fury. Shocked, the northern and southern provinces, Catholic and Protestant, sat down at the same table and signed an agreement. They pledged to drive out the foreign troops together, to stop religious persecution and to settle common matters in an assembly, the States General. The union did not last long, but the idea was revolutionary: territories with different languages and religions setting aside their divisions to defend peace and common rights, deciding together. Does it remind you of something? Think about it when, at the European Parliament, you have to reach an agreement with delegates from countries very different from yours.',
          },
        },
      ],
      games: [
        {
          kind: 'match',
          prompt: { it: 'Abbina ogni parte del Municipio al suo stile', en: 'Match each part of the Town Hall to its style' },
          pairs: [
            [{ it: 'Facciata sulla Hoogpoort, piena di decorazioni', en: 'Hoogpoort façade, full of decoration' }, { it: 'Gotico fiammeggiante', en: 'Flamboyant Gothic' }],
            [{ it: 'Facciata sul Botermarkt, con colonne regolari', en: 'Botermarkt façade, with regular columns' }, { it: 'Rinascimento', en: 'Renaissance' }],
          ],
        },
        {
          kind: 'quiz',
          questions: [
            {
              q: { it: 'Che cosa decisero le province con la Pacificazione di Gand?', en: 'What did the provinces decide with the Pacification of Ghent?' },
              options: [
                { it: 'Di eleggere un nuovo re', en: 'To elect a new king' },
                { it: 'Di cacciare insieme le truppe straniere e fermare le persecuzioni religiose', en: 'To drive out the foreign troops together and stop religious persecution' },
                { it: 'Di unirsi alla Francia', en: 'To join France' },
              ],
              answer: 1,
              why: { it: 'Cattolici e protestanti, nord e sud, firmarono insieme nel 1576.', en: 'Catholics and Protestants, north and south, signed together in 1576.' },
            },
          ],
        },
      ],
    },
    {
      id: 'sint-niklaas',
      galleries: ['sint-niklaas', 'san nicola', 'st nicholas', 'korenmarkt', 'mercato del grano', 'grain market', 'post', 'poste'],
      floor: 'centro',
      pin: g.pin(51.0541, 3.7228),
      minutes: 9,
      title: { it: 'San Nicola e il Mercato del Grano', en: 'St Nicholas and the Grain Market' },
      area: { it: 'Sint-Niklaaskerk · Korenmarkt (esterno)', en: 'Sint-Niklaaskerk · Korenmarkt (outside)' },
      directions: {
        it: 'Tornate verso il Beffroi e proseguite dritti verso ovest lungo la piazza (Emile Braunplein): la chiesa grigia con la torre al centro è San Nicola. Dietro c’è la piazza del Korenmarkt.',
        en: 'Go back towards the Belfry and keep walking west across the square (Emile Braunplein): the grey church with the tower in the middle is St Nicholas’. Behind it is the Korenmarkt square.',
      },
      audio: {
        it: 'La chiesa di San Nicola è la più antica delle tre torri: fu costruita nel Duecento ed era la chiesa dei mercanti, perché San Nicola era il loro protettore. Notate il colore grigio-azzurro della pietra: è la pietra di Tournai, che arrivava in barca lungo il fiume Schelda. Per questo lo stile si chiama “gotico della Schelda”. Un dettaglio curioso: la torre non è sopra la facciata, ma al centro della chiesa, nel punto in cui i bracci si incrociano. Serviva anche come torre di avvistamento per la città.',
        en: 'St Nicholas’ Church is the oldest of the three towers: it was built in the thirteenth century and was the merchants’ church, because St Nicholas was their patron. Notice the blue-grey colour of the stone: it is Tournai stone, which came by boat along the river Scheldt. That is why the style is called “Scheldt Gothic”. A curious detail: the tower is not above the façade but in the middle of the church, where the arms cross. It also served as a lookout tower for the city.',
      },
      works: [
        {
          title: { it: 'Il Korenmarkt, la piazza del grano', en: 'The Korenmarkt, the grain square' },
          date: { it: 'dal Medioevo', en: 'since the Middle Ages' },
          note: { it: 'Il grano arrivava dalla Francia lungo i fiumi.', en: 'Grain came from France along the rivers.' },
          audio: {
            it: 'Il Korenmarkt è la piazza del mercato del grano. Gand aveva un privilegio molto prezioso, il cosiddetto diritto di deposito: tutto il grano che passava lungo i fiumi doveva fermarsi in città ed essere messo in vendita qui per un certo periodo. Così Gand non soffriva la fame e i suoi mercanti si arricchivano. Il grande palazzo con le torrette sul lato della piazza sembra un castello, ma era l’ufficio postale, costruito all’inizio del Novecento, quando Gand si preparava a ospitare l’Esposizione universale del 1913. Oggi è un albergo e un centro commerciale. Ancora oggi il Korenmarkt è uno dei punti d’incontro dei giovani di Gand, che è una grande città universitaria: gli studenti sono decine di migliaia.',
            en: 'The Korenmarkt is the grain market square. Ghent had a very valuable privilege, the so-called staple right: all the grain travelling along the rivers had to stop in the city and be put on sale here for a certain time. So Ghent did not go hungry and its merchants grew rich. The big building with turrets on one side of the square looks like a castle, but it was the post office, built in the early twentieth century, when Ghent was preparing to host the 1913 World’s Fair. Today it is a hotel and shopping centre. The Korenmarkt is still one of the meeting points for young people in Ghent, a big university city with tens of thousands of students.',
          },
        },
      ],
      games: [],
    },
    {
      id: 'sint-michielsbrug',
      galleries: ['sint-michielsbrug', 'ponte di san michele', 'st michael', 'ponte', 'bridge', 'tre torri', 'three towers'],
      floor: 'centro',
      pin: g.pin(51.0538, 3.7209),
      minutes: 9,
      title: { it: 'Il ponte delle tre torri', en: 'The bridge of the three towers' },
      area: { it: 'Sint-Michielsbrug', en: 'Sint-Michielsbrug' },
      directions: {
        it: 'Dal Korenmarkt andate verso il fiume: il grande ponte di pietra è il Sint-Michielsbrug. Salite al centro del ponte e giratevi verso la città.',
        en: 'From the Korenmarkt head towards the river: the big stone bridge is Sint-Michielsbrug. Go to the middle of the bridge and turn to face the city.',
      },
      audio: {
        it: 'Questo è il punto panoramico più famoso di Gand. Guardate verso la città: vedete le tre torri allineate, una dietro l’altra. La più vicina è San Nicola, poi il Beffroi con il drago, e infine la torre della cattedrale di San Bavone. Il ponte su cui siete è stato costruito tra il 1905 e il 1909, sempre in vista dell’Esposizione universale del 1913, quando la città restaurò molti edifici per mostrarsi al mondo. Sotto di voi scorre la Leie, il fiume che ha portato a Gand ricchezza e commercio. Girandovi verso l’altro lato vedete la chiesa di San Michele, che dà il nome al ponte.',
        en: 'This is Ghent’s most famous viewpoint. Look towards the city: you can see the three towers lined up, one behind the other. The closest is St Nicholas’, then the Belfry with its dragon, and finally the tower of St Bavo’s Cathedral. The bridge you are standing on was built between 1905 and 1909, again with the 1913 World’s Fair in mind, when the city restored many buildings to show itself to the world. Beneath you flows the Leie, the river that brought Ghent wealth and trade. Turning to the other side you see St Michael’s Church, which gives the bridge its name.',
      },
      works: [],
      games: [
        {
          kind: 'order',
          prompt: { it: 'Dal ponte, metti le tre torri in ordine, dalla più vicina alla più lontana', en: 'From the bridge, put the three towers in order, from nearest to farthest' },
          items: [
            { label: { it: 'Chiesa di San Nicola', en: 'St Nicholas’ Church' } },
            { label: { it: 'Beffroi', en: 'Belfry' } },
            { label: { it: 'Cattedrale di San Bavone', en: 'St Bavo’s Cathedral' } },
          ],
        },
      ],
    },
    {
      id: 'graslei',
      galleries: ['graslei', 'korenlei', 'molo delle erbe', 'quay', 'gilde', 'guild', 'corporazioni', 'spijker', 'korenstapelhuis', 'tolhuisje'],
      floor: 'centro',
      pin: g.pin(51.0553, 3.7211),
      minutes: 14,
      title: { it: 'Graslei e Korenlei, i moli delle corporazioni', en: 'Graslei and Korenlei, the guild quays' },
      area: { it: 'Graslei · Korenlei', en: 'Graslei · Korenlei' },
      directions: {
        it: 'Dal ponte scendete sul lato sinistro del fiume (Korenlei) e camminate lungo l’acqua guardando le facciate sulla riva opposta: quella è la Graslei. Al ponte successivo (Grasbrug) attraversate e tornate indietro sulla Graslei.',
        en: 'From the bridge go down to the left bank (Korenlei) and walk along the water looking at the façades on the opposite bank: that is the Graslei. At the next bridge (Grasbrug) cross over and come back along the Graslei.',
      },
      audio: {
        it: 'Siete nel cuore del porto medievale di Gand. Le due rive del fiume si chiamano Graslei, il molo delle erbe, e Korenlei, il molo del grano. Qui attraccavano le barche e si scaricavano le merci. Le case strette e alte, una diversa dall’altra, erano le sedi delle corporazioni: i barcaioli, i misuratori di grano, i muratori. Ogni corporazione voleva una facciata più bella di quella del vicino, per mostrare la propria ricchezza e importanza. In estate i ragazzi di Gand si siedono sul bordo del molo con i piedi verso l’acqua: è il salotto all’aperto della città.',
        en: 'You are in the heart of Ghent’s medieval harbour. The two banks of the river are called Graslei, the herb quay, and Korenlei, the grain quay. Boats moored here and unloaded their goods. The tall, narrow houses, each one different, were guild halls: the boatmen, the grain measurers, the masons. Each guild wanted a more beautiful façade than its neighbour, to show off its wealth and importance. In summer Ghent’s young people sit on the edge of the quay with their feet towards the water: it is the city’s open-air living room.',
      },
      works: [
        {
          title: { it: 'Leggere una facciata della Graslei', en: 'Reading a Graslei façade' },
          date: { it: 'XII–XVIII secolo', en: '12th–18th century' },
          note: { it: 'Dal granaio romanico del 1200 circa alla casetta della dogana del Seicento.', en: 'From the Romanesque granary of around 1200 to the 17th-century toll house.' },
          audio: {
            it: 'Proviamo a leggere la Graslei come un libro di storia dell’architettura. Cercate l’edificio più semplice e massiccio, di pietra grigia, con le finestre piccole e il tetto a gradoni: è il Korenstapelhuis, chiamato “Spijker”, un granaio costruito intorno al 1200 in stile romanico. Era il magazzino dove si conservava il grano del diritto di deposito: le mura spesse lo proteggevano da ladri e incendi. Accanto c’è la piccolissima casetta della dogana, del Seicento, dove si pagavano le tasse sulle merci. Poco più in là c’è la casa della corporazione dei barcaioli liberi, del 1531, piena di decorazioni gotiche: in cima, guardate bene, c’è una nave. Le corporazioni erano come piccoli parlamenti di mestiere: avevano regole, elezioni, una cassa comune per aiutare chi si ammalava, e difendevano i diritti dei loro membri. Un’ultima curiosità: molte di queste facciate sono state restaurate, e alcune quasi ricostruite, per l’Esposizione universale del 1913. Gand voleva mostrare al mondo un Medioevo perfetto. Un po’ come una scenografia, ma bellissima.',
            en: 'Let’s read the Graslei like an architecture history book. Look for the simplest, most massive building, in grey stone, with small windows and a stepped gable: it is the Korenstapelhuis, known as the “Spijker”, a granary built around 1200 in Romanesque style. It was the warehouse for the grain of the staple right: its thick walls protected it from thieves and fire. Next to it is the tiny toll house, from the seventeenth century, where taxes on goods were paid. A little further on is the guild house of the free boatmen, from 1531, full of Gothic decoration: at the top, look closely, there is a ship. Guilds were like little trade parliaments: they had rules, elections, a common fund to help members who fell ill, and they defended their members’ rights. One last curiosity: many of these façades were restored, and some almost rebuilt, for the 1913 World’s Fair. Ghent wanted to show the world a perfect Middle Ages. A bit like a film set, but a beautiful one.',
          },
        },
      ],
      games: [
        {
          kind: 'hunt',
          prompt: { it: 'Sulla Graslei, trova:', en: 'On the Graslei, find:' },
          items: [
            { it: 'Il granaio di pietra grigia con le finestre piccole', en: 'The grey stone granary with small windows' },
            { it: 'Una nave scolpita in cima a una facciata', en: 'A ship carved at the top of a façade' },
            { it: 'La casetta più piccola del molo', en: 'The smallest little house on the quay' },
            { it: 'Una data scritta su una facciata', en: 'A date written on a façade' },
          ],
        },
      ],
    },
    {
      id: 'groentenmarkt',
      galleries: ['groentenmarkt', 'mercato delle verdure', 'vegetable market', 'groot vleeshuis', 'macelleria', 'meat hall', 'prosciutti', 'hams', 'cuberdon', 'gentse neuzen', 'nasi di gand'],
      floor: 'centro',
      pin: g.pin(51.0565, 3.7218),
      minutes: 7,
      title: { it: 'La Grande Macelleria e i “nasi di Gand”', en: 'The Great Meat Hall and the “Ghent noses”' },
      area: { it: 'Groentenmarkt · Groot Vleeshuis', en: 'Groentenmarkt · Groot Vleeshuis' },
      directions: {
        it: 'Dalla fine della Graslei proseguite dritti: la piazzetta subito dopo il ponte è il Groentenmarkt. Il lungo edificio gotico basso, sulla destra, è la Grande Macelleria.',
        en: 'From the end of the Graslei keep going straight: the small square just past the bridge is the Groentenmarkt. The long, low Gothic building on the right is the Great Meat Hall.',
      },
      audio: {
        it: 'Il lungo edificio gotico con il tetto altissimo è il Groot Vleeshuis, la Grande Macelleria, costruita all’inizio del Quattrocento. Era l’unico posto della città dove si poteva vendere carne: così le autorità potevano controllarne la qualità e riscuotere le tasse. Se la porta è aperta, sbirciate: dal soffitto pendono ancora prosciutti, perché oggi ospita prodotti tipici delle Fiandre orientali. E sulla piazza cercate i carretti dei cuberdon, i “nasi di Gand”: caramelle a forma di cono, viola, dure fuori e morbide dentro. Si racconta che due venditori rivali si siano contesi questo angolo per anni, a colpi di prezzi e di insulti!',
        en: 'The long Gothic building with the very tall roof is the Groot Vleeshuis, the Great Meat Hall, built in the early fifteenth century. It was the only place in the city where meat could be sold: that way the authorities could check its quality and collect taxes. If the door is open, take a peek: hams still hang from the ceiling, because today it sells regional products from East Flanders. And on the square look out for the cuberdon carts, the “Ghent noses”: purple cone-shaped sweets, hard outside and soft inside. The story goes that two rival sellers fought over this corner for years, with price wars and insults!',
      },
      works: [],
      games: [],
    },
    {
      id: 'gravensteen',
      galleries: ['gravensteen', 'castello', 'castle', 'conti', 'counts', 'sint-veerleplein', 'birra', 'beer'],
      floor: 'centro',
      pin: g.pin(51.0572, 3.7206),
      minutes: 13,
      title: { it: 'Il Castello dei Conti', en: 'The Castle of the Counts' },
      area: { it: 'Gravensteen · Sint-Veerleplein (esterno)', en: 'Gravensteen · Sint-Veerleplein (outside)' },
      directions: {
        it: 'Dal Groentenmarkt attraversate il ponte verso ovest: il castello con le torri merlate e il fossato è davanti a voi. La vista migliore è dalla piazza Sint-Veerleplein o dal ponte sul canale.',
        en: 'From the Groentenmarkt cross the bridge westwards: the castle with crenellated towers and a moat is in front of you. The best view is from Sint-Veerleplein square or from the bridge over the canal.',
      },
      audio: {
        it: 'Ecco il Gravensteen, il Castello dei Conti, l’unico castello medievale con fossato ancora intatto nelle Fiandre. Fu costruito nel 1180 dal conte Filippo d’Alsazia, appena tornato dalle crociate, ispirandosi alle fortezze che aveva visto in Terra Santa. Ma il castello non serviva solo a difendersi dai nemici esterni: serviva anche a ricordare alla ricca e ribelle Gand chi comandava.',
        en: 'Here is the Gravensteen, the Castle of the Counts, the only medieval castle in Flanders with its moat still intact. It was built in 1180 by Count Philip of Alsace, just back from the crusades, inspired by the fortresses he had seen in the Holy Land. But the castle did not only defend against outside enemies: it also served to remind rich and rebellious Ghent who was in charge.',
      },
      works: [
        {
          title: { it: 'Tribunale, zecca, prigione, fabbrica… e una protesta per la birra', en: 'Court, mint, prison, factory… and a beer protest' },
          date: '1180 · 1949',
          note: { it: 'Un castello che ha cambiato mille volte funzione.', en: 'A castle that changed its role a thousand times.' },
          audio: {
            it: 'La vita di questo castello è stata lunghissima e piena di cambiamenti. Quando i conti si trasferirono in residenze più comode, il Gravensteen diventò tribunale, zecca dove si coniavano le monete e prigione, con tanto di strumenti di tortura che oggi sono esposti all’interno. Nell’Ottocento fu venduto a privati e diventò addirittura una filatura di cotone, con le case degli operai costruite contro le mura. Alla fine dell’Ottocento la città lo comprò, abbatté le costruzioni aggiunte e lo restaurò, ricostruendo anche alcune parti per renderlo ancora più “medievale”. La storia più divertente, però, è del 1949: un gruppo di studenti universitari occupò il castello per protestare contro l’aumento del prezzo della birra. Erano 138, chiusero il portone, appesero striscioni sulle mura e tirarono frutta marcia ai poliziotti, finché i pompieri non entrarono con le scale e li fecero uscire. Nessuno fu processato, e ogni anno, il 16 novembre, gli studenti di Gand festeggiano l’anniversario. L’episodio è diventato una leggenda studentesca di Gand. Riflessione da delegati: la protesta pacifica e un po’ ironica è una lunga tradizione europea. Ma ricordate che nei parlamenti le battaglie si vincono con gli argomenti, non con i pomodori!',
            en: 'This castle has had a very long life full of changes. When the counts moved to more comfortable residences, the Gravensteen became a court of law, a mint where coins were struck, and a prison, complete with instruments of torture now displayed inside. In the nineteenth century it was sold to private owners and even became a cotton mill, with workers’ houses built against its walls. At the end of the nineteenth century the city bought it, pulled down the added buildings and restored it, even rebuilding some parts to make it look more “medieval”. The funniest story, though, dates from 1949: a group of university students occupied the castle to protest against a rise in the price of beer. There were 138 of them: they shut the gate, hung banners from the walls and pelted the police with rotten fruit, until firefighters got in with ladders and brought them out. Nobody was prosecuted, and every year on 16 November Ghent’s students celebrate the anniversary. The episode has become a Ghent student legend. A thought for delegates: peaceful and slightly ironic protest is a long European tradition. But remember that in parliaments battles are won with arguments, not tomatoes!',
          },
        },
      ],
      games: [
        {
          kind: 'order',
          prompt: { it: 'Metti in ordine le “vite” del Gravensteen', en: 'Put the Gravensteen’s “lives” in order' },
          items: [
            { label: { it: 'Fortezza del conte Filippo d’Alsazia', en: 'Fortress of Count Philip of Alsace' }, tag: '1180' },
            { label: { it: 'Tribunale, zecca e prigione', en: 'Court, mint and prison' }, tag: '…' },
            { label: { it: 'Filatura di cotone', en: 'Cotton mill' }, tag: '1800s' },
            { label: { it: 'Restauro e museo', en: 'Restoration and museum' }, tag: '~1900' },
            { label: { it: 'Occupazione degli studenti per la birra', en: 'Student occupation over beer' }, tag: '1949' },
          ],
        },
      ],
    },
    {
      id: 'patershol',
      galleries: ['patershol', 'conciatori', 'tanners', 'kraanlei', 'vicoli', 'alleys', 'carmelitani', 'carmelites'],
      floor: 'centro',
      pin: g.pin(51.0585, 3.7222),
      minutes: 8,
      title: { it: 'Il Patershol', en: 'The Patershol' },
      area: { it: 'Patershol · Kraanlei', en: 'Patershol · Kraanlei' },
      directions: {
        it: 'Dal castello prendete la stradina verso nord-est (Geldmunt, poi Kraanlei lungo il fiume) ed entrate nei vicoli del Patershol, sulla sinistra.',
        en: 'From the castle take the lane north-east (Geldmunt, then Kraanlei along the river) and go into the Patershol lanes on your left.',
      },
      audio: {
        it: 'Il Patershol è un labirinto di vicoli stretti e casette basse. Il nome viene probabilmente da un passaggio, una specie di “buco”, che collegava il quartiere al convento dei padri carmelitani. Nel Medioevo qui vivevano conciatori di pelli e artigiani; più tardi divenne un quartiere povero e malfamato, tanto che negli anni Settanta si pensò di demolirlo. Invece fu restaurato e oggi è uno dei quartieri più amati di Gand, pieno di piccoli ristoranti. Tornando verso il fiume, lungo la Kraanlei, guardate le facciate delle case: su una di esse sono scolpite le Sette opere di misericordia, su un’altra un flautista. Il nome Kraanlei viene dalla gru, “kraan”, che scaricava le merci dalle barche.',
        en: 'The Patershol is a maze of narrow lanes and low houses. The name probably comes from a passage, a kind of “hole”, linking the quarter to the monastery of the Carmelite fathers. In the Middle Ages tanners and craftsmen lived here; later it became a poor, rough neighbourhood, so much so that in the 1970s there were plans to demolish it. Instead it was restored and today it is one of Ghent’s best-loved quarters, full of small restaurants. As you go back towards the river along the Kraanlei, look at the house fronts: one is carved with the Seven Works of Mercy, another with a flute player. The name Kraanlei comes from the crane, “kraan”, that unloaded goods from the boats.',
      },
      works: [],
      games: [
        {
          kind: 'quiz',
          questions: [
            {
              q: { it: 'Che cosa si pensava di fare del Patershol negli anni Settanta?', en: 'What was planned for the Patershol in the 1970s?' },
              options: [{ it: 'Demolirlo', en: 'Demolishing it' }, { it: 'Trasformarlo in un porto', en: 'Turning it into a harbour' }, { it: 'Farne un’università', en: 'Making it a university' }],
              answer: 0,
              why: { it: 'Fu salvato e restaurato: oggi è uno dei quartieri più amati.', en: 'It was saved and restored: today it is one of the best-loved quarters.' },
            },
          ],
        },
      ],
    },
    {
      id: 'vrijdagmarkt',
      galleries: ['vrijdagmarkt', 'mercato del venerdì', 'friday market', 'artevelde', 'dulle griet', 'cannone', 'cannon', 'ons huis', 'toreken'],
      floor: 'centro',
      pin: g.pin(51.0570, 3.7257),
      minutes: 12,
      title: { it: 'La piazza del Venerdì e il cannone Dulle Griet', en: 'Friday Market and the Dulle Griet cannon' },
      area: { it: 'Vrijdagmarkt', en: 'Vrijdagmarkt' },
      directions: {
        it: 'Dalla Kraanlei proseguite verso est: dopo il ponte, sulla destra, c’è il gigantesco cannone rosso Dulle Griet. Pochi passi più avanti si apre la grande piazza del Vrijdagmarkt, con la statua al centro.',
        en: 'From the Kraanlei continue east: after the bridge, on your right, is the giant red cannon Dulle Griet. A few steps further on opens the great Vrijdagmarkt square, with a statue in the middle.',
      },
      audio: {
        it: 'Prima di entrare nella piazza, salutate Dulle Griet, “Margherita la pazza”: è un enorme cannone di ferro del Quattrocento, lungo circa cinque metri e pesante più di dodici tonnellate. Era così pesante da muovere che fu usato pochissimo. Poi eccoci nel Vrijdagmarkt, la piazza del mercato del venerdì. Per secoli qui si riuniva il popolo di Gand: si facevano assemblee, feste, rivolte e si accoglievano i sovrani. Guardate l’edificio con la scritta “Ons Huis”, la nostra casa: era la sede del movimento operaio socialista, nato tra i lavoratori delle fabbriche tessili di Gand nell’Ottocento.',
        en: 'Before entering the square, say hello to Dulle Griet, “Mad Meg”: an enormous fifteenth-century iron cannon, about five metres long and weighing more than twelve tonnes. It was so heavy to move that it was hardly ever used. And here we are in the Vrijdagmarkt, the Friday market square. For centuries the people of Ghent gathered here: for assemblies, festivals, revolts and to welcome rulers. Look at the building with the words “Ons Huis”, our house: it was the headquarters of the socialist workers’ movement, born among the workers of Ghent’s textile factories in the nineteenth century.',
      },
      works: [
        {
          title: { it: 'Jacob van Artevelde, il “saggio di Gand”', en: 'Jacob van Artevelde, the “wise man of Ghent”' },
          artist: { it: 'Statua del 1863', en: 'Statue from 1863' },
          date: '1338–1345',
          note: { it: 'Con il braccio teso indica… l’Inghilterra.', en: 'With his outstretched arm he points… to England.' },
          audio: {
            it: 'La statua al centro della piazza rappresenta Jacob van Artevelde, un ricco mercante che nel 1338 diventò il capo di Gand. Erano gli anni della Guerra dei Cent’anni tra Francia e Inghilterra. Il conte di Fiandra stava con il re di Francia, ma Gand viveva della lana inglese: senza lana, i tessitori sarebbero rimasti senza lavoro e la città alla fame. Artevelde scelse una strada diplomatica: dichiarò le Fiandre neutrali e negoziò con il re d’Inghilterra perché la lana continuasse ad arrivare. Si dice che il braccio teso della statua indichi proprio l’Inghilterra. Per alcuni anni Gand, Bruges e Ypres governarono insieme le Fiandre, come una piccola federazione di città. Ma la politica era pericolosa: nel 1345 Artevelde fu ucciso durante una rivolta. La sua storia è una lezione per un parlamento: l’economia e la politica sono sempre intrecciate, e a volte la neutralità e il negoziato sono le armi più potenti. Pensate a quanto oggi l’Unione Europea discuta di commercio con i suoi vicini, Regno Unito compreso.',
            en: 'The statue in the middle of the square depicts Jacob van Artevelde, a wealthy merchant who became leader of Ghent in 1338. These were the years of the Hundred Years’ War between France and England. The Count of Flanders sided with the King of France, but Ghent lived on English wool: without wool, the weavers would be out of work and the city would starve. Artevelde chose a diplomatic path: he declared Flanders neutral and negotiated with the King of England so that the wool would keep coming. They say the statue’s outstretched arm points towards England. For a few years Ghent, Bruges and Ypres governed Flanders together, like a little federation of cities. But politics was dangerous: in 1345 Artevelde was killed in a riot. His story is a lesson for a parliament: economics and politics are always intertwined, and sometimes neutrality and negotiation are the most powerful weapons. Think how much the European Union discusses trade with its neighbours today, the United Kingdom included.',
          },
        },
      ],
      games: [
        {
          kind: 'quiz',
          questions: [
            {
              q: { it: 'Perché Artevelde negoziò con l’Inghilterra?', en: 'Why did Artevelde negotiate with England?' },
              options: [
                { it: 'Per sposare una principessa inglese', en: 'To marry an English princess' },
                { it: 'Perché Gand aveva bisogno della lana inglese', en: 'Because Ghent needed English wool' },
                { it: 'Per comprare cannoni', en: 'To buy cannons' },
              ],
              answer: 1,
              why: { it: 'Senza lana, i tessitori di Gand sarebbero rimasti senza lavoro.', en: 'Without wool, Ghent’s weavers would have been out of work.' },
            },
            {
              q: { it: 'Quanto pesa circa il cannone Dulle Griet?', en: 'Roughly how much does the Dulle Griet cannon weigh?' },
              options: [{ it: '1 tonnellata', en: '1 tonne' }, { it: 'Più di 12 tonnellate', en: 'Over 12 tonnes' }, { it: '100 tonnellate', en: '100 tonnes' }],
              answer: 1,
              why: { it: 'Così pesante che fu usato pochissimo.', en: 'So heavy that it was hardly ever used.' },
            },
          ],
        },
      ],
    },
    {
      id: 'graffiti',
      galleries: ['werregarenstraat', 'werregarenstraatje', 'graffiti', 'street art', 'murales', 'vicolo', 'alley'],
      floor: 'centro',
      pin: g.pin(51.0551, 3.7246),
      minutes: 8,
      title: { it: 'Il vicolo dei graffiti', en: 'Graffiti Alley' },
      area: { it: 'Werregarenstraatje · fine del percorso', en: 'Werregarenstraatje · end of the route' },
      directions: {
        it: 'Dal Vrijdagmarkt prendete la Langemunt e poi la Onderstraat verso sud: sulla destra si apre un vicoletto tutto colorato, la Werregarenstraat. Percorretelo e sbucate sulla Hoogpoort, a due passi dal Municipio e dalla cattedrale.',
        en: 'From the Vrijdagmarkt take Langemunt and then Onderstraat south: on your right opens a narrow, colourful lane, Werregarenstraat. Walk through it and you come out on Hoogpoort, a stone’s throw from the Town Hall and the cathedral.',
      },
      audio: {
        it: 'Ultima tappa, ed è la più moderna. Questo vicolo è il Werregarenstraatje, la “via dei graffiti”. Dal 1995 la città lo ha trasformato in una “zona di tolleranza”: chiunque può dipingere sui muri, con una sola regola non scritta, rispettare i lavori di chi è più bravo di te. Il risultato è una galleria d’arte all’aperto che cambia ogni settimana: i disegni si sovrappongono, si cancellano, si rinnovano. Nella stessa città dove si conserva l’Agnello mistico, dipinto con pennelli minuscoli seicento anni fa, i giovani continuano a esprimersi con le bombolette. Gand ama mescolare passato e presente. Complimenti, avete finito il percorso! Da qui, in due minuti, tornate a Sint-Baafsplein. Controllate l’ora del ritrovo; se avete tempo, guardate gli extra.',
        en: 'Last stop, and it is the most modern. This lane is the Werregarenstraatje, “graffiti street”. Since 1995 the city has made it a “tolerance zone”: anyone may paint on the walls, with just one unwritten rule, respect the work of those better than you. The result is an open-air art gallery that changes every week: pictures overlap, get painted over and renewed. In the same city that keeps the Mystic Lamb, painted with tiny brushes six hundred years ago, young people keep expressing themselves with spray cans. Ghent loves mixing past and present. Well done, you have finished the route! From here you are two minutes from Sint-Baafsplein. Check the meeting time; if you have time, look at the extras.',
      },
      works: [],
      games: [
        {
          kind: 'hunt',
          prompt: { it: 'Nel vicolo, trova un graffito con…', en: 'In the alley, find a graffiti with…' },
          items: [
            { it: 'Un volto', en: 'A face' },
            { it: 'Un animale', en: 'An animal' },
            { it: 'Una parola in una lingua che non conosci', en: 'A word in a language you don’t know' },
            { it: 'Le stelle dell’Unione Europea (se le trovi, sei un vero delegato!)', en: 'The EU stars (if you find them, you’re a true delegate!)' },
          ],
        },
      ],
    },
  ],
  extras: [
    {
      id: 'prinsenhof',
      galleries: ['prinsenhof', 'carlo v', 'charles v', 'donkere poort', 'porta scura', 'dark gate'],
      floor: 'centro',
      pin: g.pin(51.0590, 3.7176),
      minutes: 12,
      title: { it: 'Il Prinsenhof, dove nacque Carlo V', en: 'The Prinsenhof, where Charles V was born' },
      area: { it: 'Prinsenhof · esterno', en: 'Prinsenhof · outside' },
      directions: {
        it: 'Dal Gravensteen seguite il canale Lieve verso nord-ovest per circa 5 minuti, fino alla piazzetta Prinsenhof.',
        en: 'From the Gravensteen follow the Lieve canal north-west for about 5 minutes, to the small Prinsenhof square.',
      },
      audio: {
        it: 'Qui sorgeva il Prinsenhof, la Corte del Principe, un enorme palazzo dei duchi di Borgogna con centinaia di stanze, giardini e perfino uno zoo. Il 24 febbraio 1500 vi nacque Carlo, il futuro imperatore Carlo V. Del palazzo oggi resta quasi solo la Donkere Poort, la Porta scura, un arco di pietra. Sulla piazzetta, una statua ricorda il piccolo Carlo. È sorprendente pensare che l’uomo più potente d’Europa sia nato in un angolo così tranquillo.',
        en: 'This was the site of the Prinsenhof, the Prince’s Court, a huge palace of the Dukes of Burgundy with hundreds of rooms, gardens and even a zoo. On 24 February 1500 Charles, the future Emperor Charles V, was born here. Today almost nothing remains of the palace except the Donkere Poort, the Dark Gate, a stone arch. On the little square a statue remembers the young Charles. It is surprising to think that the most powerful man in Europe was born in such a quiet corner.',
      },
      works: [],
      games: [],
    },
    {
      id: 'rabot',
      galleries: ['rabot', 'chiusa', 'lock', 'fortificazione', 'fortification', 'lieve'],
      floor: 'centro',
      pin: g.pin(51.0604, 3.7160),
      minutes: 10,
      title: { it: 'Il Rabot, la chiusa fortificata', en: 'The Rabot, the fortified lock' },
      area: { it: 'Rabot · esterno', en: 'Rabot · outside' },
      directions: {
        it: 'Dal Prinsenhof proseguite lungo il canale Lieve verso nord-ovest per qualche minuto: le due torri rotonde con i tetti a punta sono il Rabot.',
        en: 'From the Prinsenhof continue along the Lieve canal north-west for a few minutes: the two round towers with pointed roofs are the Rabot.',
      },
      audio: {
        it: 'Il Rabot fu costruito nel 1489: è una chiusa fortificata, cioè un passaggio d’acqua protetto da torri. Regolava il livello del canale Lieve, scavato dagli abitanti di Gand nel Duecento per avere una via d’acqua tutta loro verso il mare, senza dover passare da Bruges. Una vera guerra commerciale tra città vicine!',
        en: 'The Rabot was built in 1489: it is a fortified lock, a water passage protected by towers. It controlled the level of the Lieve canal, dug by the people of Ghent in the thirteenth century to have their own waterway to the sea, without having to go through Bruges. A real trade war between neighbouring cities!',
      },
      works: [],
      games: [],
    },
    {
      id: 'sint-jacobs',
      galleries: ['sint-jacobs', 'san giacomo', 'st james', 'bij sint-jacobs', 'mercatino', 'flea market'],
      floor: 'centro',
      pin: g.pin(51.0574, 3.7284),
      minutes: 8,
      title: { it: 'San Giacomo e il mercatino delle pulci', en: 'St James and the flea market' },
      area: { it: 'Bij Sint-Jacobs · esterno', en: 'Bij Sint-Jacobs · outside' },
      directions: {
        it: 'Dal Vrijdagmarkt prendete la stradina verso est: in due minuti arrivate alla chiesa di San Giacomo, con le sue due torri sulla facciata.',
        en: 'From the Vrijdagmarkt take the lane east: in two minutes you reach St James’ Church, with its two towers on the façade.',
      },
      audio: {
        it: 'La chiesa di San Giacomo era una tappa per i pellegrini diretti a Santiago de Compostela, in Spagna: un altro filo che lega le città europee da secoli. Nei fine settimana, intorno alla chiesa, c’è un mercatino delle pulci dove si trova di tutto, dai vecchi dischi alle cartoline. Ottimo per un souvenir originale.',
        en: 'St James’ Church was a stop for pilgrims heading to Santiago de Compostela in Spain: another thread that has linked European cities for centuries. At weekends there is a flea market around the church where you can find anything, from old records to postcards. Great for an original souvenir.',
      },
      works: [],
      games: [],
    },
  ],
}
