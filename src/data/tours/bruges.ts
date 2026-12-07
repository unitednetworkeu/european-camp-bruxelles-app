import type { Tour } from './types'
import { makeGeo } from './geo'

// Visita a piedi del centro di Bruges: solo all'aperto, nessun biglietto.
// 2 ore nette dal Minnewater (vicino al parcheggio dei pullman) al Jan van Eyckplein.
const H = 460
const g = makeGeo({ n: 51.2152, s: 51.1995, w: 3.2195, e: 3.2382 }, H)

export const bruges: Tour = {
  id: 'bruges',
  kind: 'city',
  emoji: '🦢',
  name: { it: 'Bruges', en: 'Bruges' },
  duration: { it: '2 ore nette a piedi · 10 tappe', en: '2 hours of walking and stops · 10 stops' },
  intro: {
    it: 'Dal Lago dell’Amore al cuore della città mercantile: beghinaggio, canali, il Burg, il Markt con il Beffroi e la piazza dove è nata la parola “Borsa”. Tutto all’aperto, nessun biglietto. Le 2 ore sono il tempo netto: con le soste potete distribuirle su mezza giornata.',
    en: 'From the Lake of Love to the heart of the merchant city: the beguinage, the canals, the Burg, the Markt with its Belfry and the square where the word “bourse” was born. All outdoors, no tickets. The 2 hours are net time: with breaks you can spread them over half a day.',
  },
  entrance: { it: 'Partenza: ponte del Minnewater, vicino al parcheggio dei pullman', en: 'Start: Minnewater bridge, near the coach park' },
  roomSearch: true,
  searchHint: { it: 'Scrivi il nome della piazza o di cosa vedi (es. Markt, cigni, Beffroi, canale)', en: 'Type the square or what you see (e.g. Markt, swans, Belfry, canal)' },
  floors: [
    {
      id: 'centro',
      label: { it: 'Centro storico', en: 'Old town' },
      h: H,
      zones: [],
      water: [
        g.path([[51.1996, 3.2244], [51.2004, 3.2250], [51.2014, 3.2252], [51.2028, 3.2251], [51.2040, 3.2252], [51.2052, 3.2254], [51.2059, 3.2263], [51.2066, 3.2270], [51.2072, 3.2274], [51.2076, 3.2285], [51.2081, 3.2296], [51.2090, 3.2305], [51.2104, 3.2311], [51.2118, 3.2313], [51.2134, 3.2312], [51.2150, 3.2309]]),
        g.path([[51.2116, 3.2256], [51.2118, 3.2275], [51.2117, 3.2296], [51.2116, 3.2311]]),
        g.path([[51.2150, 3.2357], [51.2135, 3.2372], [51.2115, 3.2377], [51.2097, 3.2374]]),
      ],
      route: g.path([
        [51.2008, 3.2249], [51.2020, 3.2240], [51.2030, 3.2236], [51.2044, 3.2228], [51.2050, 3.2242],
        [51.2056, 3.2258], [51.2066, 3.2266], [51.2071, 3.2283], [51.2079, 3.2275], [51.2083, 3.2262],
        [51.2087, 3.2252], [51.2090, 3.2242], [51.2100, 3.2238], [51.2108, 3.2235], [51.2112, 3.2246], [51.2116, 3.2252],
      ]),
      labels: [
        { text: { it: 'Minnewater', en: 'Minnewater' }, x: g.xy(51.2001, 3.2262).x + 18, y: g.xy(51.2001, 3.2262).y, water: true },
        { text: { it: 'Dijver', en: 'Dijver' }, x: g.xy(51.2063, 3.2283).x + 6, y: g.xy(51.2063, 3.2283).y, water: true },
        { text: { it: 'Spiegelrei', en: 'Spiegelrei' }, x: g.xy(51.2121, 3.2285).x, y: g.xy(51.2121, 3.2285).y - 4, water: true },
        { text: { it: 'Kruisvest (mulini)', en: 'Kruisvest (windmills)' }, x: g.xy(51.2148, 3.2340).x - 12, y: g.xy(51.2148, 3.2340).y + 4 },
        { text: { it: 'Markt', en: 'Markt' }, x: g.xy(51.2091, 3.2228).x - 6, y: g.xy(51.2091, 3.2228).y },
        { text: { it: 'Burg', en: 'Burg' }, x: g.xy(51.2088, 3.2275).x + 8, y: g.xy(51.2088, 3.2275).y },
        { text: { it: 'Begijnhof', en: 'Begijnhof' }, x: g.xy(51.2022, 3.2222).x - 6, y: g.xy(51.2022, 3.2222).y },
        { text: { it: '🚌 pullman', en: '🚌 coaches' }, x: g.xy(51.1999, 3.2222).x, y: g.xy(51.1999, 3.2222).y },
      ],
    },
  ],
  stops: [
    {
      id: 'minnewater',
      galleries: ['minnewater', 'lago dell’amore', 'lago dell\'amore', 'lake of love', 'lago', 'lake', 'cigni', 'swans', 'poertoren', 'sluishuis'],
      floor: 'centro',
      pin: g.pin(51.2008, 3.2249),
      minutes: 8,
      title: { it: 'Il Lago dell’Amore', en: 'The Lake of Love' },
      area: { it: 'Minnewater', en: 'Minnewater' },
      directions: {
        it: 'Dal parcheggio dei pullman seguite le indicazioni “Centrum” e “Minnewater”: in pochi minuti arrivate al ponte sul lago, con la torre di mattoni (la Poertoren) sulla sinistra.',
        en: 'From the coach park follow the “Centrum” and “Minnewater” signs: in a few minutes you reach the bridge over the lake, with the brick tower (the Poertoren) on your left.',
      },
      audio: {
        it: 'Benvenuti a Bruges! Siete sul ponte del Minnewater, il “Lago dell’Amore”. In realtà questo specchio d’acqua era un porto: qui arrivavano le chiatte da Gand cariche di merci, e la casetta con il tetto a gradoni, la Sluishuis, regolava la chiusa. La torre di mattoni che vedete, la Poertoren, faceva parte delle mura e per un periodo fu usata come deposito di polvere da sparo. Oggi è il punto di partenza ideale: da qui saliremo verso nord, lungo i canali, fino al cuore della città.',
        en: 'Welcome to Bruges! You are on the Minnewater bridge, the “Lake of Love”. In fact this stretch of water was a harbour: barges arrived here from Ghent loaded with goods, and the little house with the stepped roof, the Sluishuis, controlled the lock. The brick tower you can see, the Poertoren, was part of the city walls and was used for a time as a gunpowder store. Today it is the perfect starting point: from here we will head north, along the canals, to the heart of the city.',
      },
      works: [
        {
          title: { it: 'I cigni di Bruges', en: 'The swans of Bruges' },
          date: '1488',
          note: { it: 'Una leggenda legata a Massimiliano d’Asburgo.', en: 'A legend linked to Maximilian of Habsburg.' },
          audio: {
            it: 'Guardate l’acqua: quasi sicuramente vedrete dei cigni. Non sono qui per caso, almeno secondo la leggenda. Nel 1488 i cittadini di Bruges, stanchi delle tasse e delle guerre, si ribellarono a Massimiliano d’Asburgo, che governava le Fiandre, e lo tennero prigioniero per alcune settimane in una casa sulla piazza del Markt. Il suo consigliere, Pieter Lanchals, fu processato e decapitato. Nello stemma di Lanchals c’era un cigno, e il suo cognome ricorda le parole “lange hals”, cioè collo lungo. Si racconta che Massimiliano, una volta tornato al potere, abbia imposto alla città di mantenere per sempre dei cigni sui canali, come ricordo e come punizione. È una leggenda, ma ancora oggi la città si prende cura dei suoi cigni, che sono diventati uno dei simboli di Bruges. E il nome Lago dell’Amore? Una storia romantica parla di una ragazza, Minna, morta tra le braccia del suo innamorato proprio qui. Più probabilmente il nome viene da una parola antica legata alla comunità o all’acqua. Ma la leggenda piace di più: dicono che chi attraversa il ponte con la persona amata la amerà per sempre.',
            en: 'Look at the water: you will almost certainly see swans. They are not here by chance, at least according to legend. In 1488 the citizens of Bruges, tired of taxes and wars, rebelled against Maximilian of Habsburg, who ruled Flanders, and held him prisoner for a few weeks in a house on the Markt. His adviser, Pieter Lanchals, was tried and beheaded. Lanchals’ coat of arms featured a swan, and his surname recalls the words “lange hals”, long neck. The story goes that Maximilian, once back in power, ordered the city to keep swans on its canals forever, as a reminder and a punishment. It is a legend, but the city still looks after its swans, which have become one of the symbols of Bruges. And the name Lake of Love? A romantic tale tells of a girl, Minna, who died in her lover’s arms right here. The name more probably comes from an old word linked to the community or to water. But people prefer the legend: they say that whoever crosses the bridge with the person they love will love them forever.',
          },
        },
      ],
      games: [
        {
          kind: 'hunt',
          prompt: { it: 'Prima di ripartire, trova intorno al lago:', en: 'Before moving on, find around the lake:' },
          items: [
            { it: 'Un cigno (o una famiglia di cigni)', en: 'A swan (or a family of swans)' },
            { it: 'La torre di mattoni (Poertoren)', en: 'The brick tower (Poertoren)' },
            { it: 'La casetta della chiusa con il tetto a gradoni', en: 'The lock house with the stepped gable' },
            { it: 'Un ponte ad arco in pietra', en: 'A stone arched bridge' },
          ],
        },
      ],
    },
    {
      id: 'begijnhof',
      galleries: ['begijnhof', 'beghinaggio', 'beguinage', 'beghine', 'beguines', 'ten wijngaarde', 'wijngaardplein', 'monache', 'nuns'],
      floor: 'centro',
      pin: g.pin(51.2022, 3.2238),
      minutes: 12,
      title: { it: 'Il Beghinaggio', en: 'The Beguinage' },
      area: { it: 'Begijnhof “Ten Wijngaarde” · ingresso gratuito al cortile', en: 'Begijnhof “Ten Wijngaarde” · free entry to the courtyard' },
      directions: {
        it: 'Dal ponte proseguite a nord costeggiando l’acqua: sulla sinistra c’è un ponticello con un portale bianco. Entrate nel cortile in silenzio: è ancora un luogo abitato e di preghiera.',
        en: 'From the bridge continue north along the water: on your left there is a little bridge with a white gateway. Enter the courtyard quietly: people still live and pray here.',
      },
      audio: {
        it: 'Silenzio, per favore: siete entrati in un piccolo mondo a parte. Il Beghinaggio fu fondato intorno al 1245 da Margherita di Costantinopoli, contessa delle Fiandre. Qui vivevano le beghine: donne laiche, spesso vedove o ragazze non sposate, che sceglievano una vita di preghiera e di lavoro senza prendere i voti come le suore. Erano libere di andarsene e di tenere i propri beni. Nel Medioevo era una scelta rara e moderna: una comunità di donne indipendenti, che si mantenevano da sole.',
        en: 'Quiet, please: you have entered a small world of its own. The Beguinage was founded around 1245 by Margaret of Constantinople, Countess of Flanders. It was home to the beguines: lay women, often widows or unmarried girls, who chose a life of prayer and work without taking vows like nuns. They were free to leave and to keep their own property. In the Middle Ages this was a rare and modern choice: a community of independent women who supported themselves.',
      },
      works: [
        {
          title: { it: 'Le case bianche e il prato', en: 'The white houses and the lawn' },
          date: { it: 'dal XIII secolo', en: 'from the 13th century' },
          note: { it: 'Patrimonio UNESCO dal 1998, con gli altri beghinaggi delle Fiandre.', en: 'UNESCO World Heritage since 1998, with the other Flemish beguinages.' },
          audio: {
            it: 'Guardatevi intorno: le casette bianche disposte attorno al prato, gli alberi alti, la chiesa. Ogni beghina aveva la sua casa o una stanza in una casa comune, e lavorava soprattutto con i tessuti: filava, tesseva, faceva pizzi, curava i malati. In tutte le Fiandre nacquero decine di beghinaggi, come piccole città nella città, con mura e porte che la sera venivano chiuse. Nel 1998 l’UNESCO li ha dichiarati Patrimonio dell’Umanità. L’ultima beghina di Bruges è morta nel Novecento; dal 1927 qui vivono suore benedettine, che hanno mantenuto lo spirito del luogo. In primavera il prato si riempie di narcisi gialli ed è uno degli angoli più fotografati della città. Pensate a quanto doveva essere diverso il mondo fuori da queste mura: mercanti, carri, canali pieni di barche. Qui dentro, invece, il tempo sembra essersi fermato.',
            en: 'Look around: the little white houses set around the lawn, the tall trees, the church. Each beguine had her own house or a room in a shared house, and worked mostly with textiles: spinning, weaving, making lace, caring for the sick. Dozens of beguinages sprang up across Flanders, like small towns within the town, with walls and gates that were closed in the evening. In 1998 UNESCO declared them World Heritage. The last beguine of Bruges died in the twentieth century; since 1927 Benedictine sisters have lived here, keeping the spirit of the place alive. In spring the lawn fills with yellow daffodils and it is one of the most photographed corners of the city. Think how different the world outside these walls must have been: merchants, carts, canals full of boats. In here, instead, time seems to have stood still.',
          },
        },
      ],
      games: [
        {
          kind: 'quiz',
          questions: [
            {
              q: { it: 'Chi erano le beghine?', en: 'Who were the beguines?' },
              options: [
                { it: 'Suore di clausura', en: 'Cloistered nuns' },
                { it: 'Donne laiche che vivevano in comunità senza voti', en: 'Lay women living in a community without vows' },
                { it: 'Mogli dei mercanti stranieri', en: 'Wives of foreign merchants' },
              ],
              answer: 1,
              why: { it: 'Potevano lasciare il beghinaggio e tenere i propri beni.', en: 'They could leave the beguinage and keep their own property.' },
            },
          ],
        },
      ],
    },
    {
      id: 'sint-jan',
      galleries: ['sint-janshospitaal', 'sint jans', 'ospedale', 'hospital', 'san giovanni', 'st john', 'memling', 'mariastraat'],
      floor: 'centro',
      pin: g.pin(51.2045, 3.2227),
      minutes: 8,
      title: { it: 'L’antico ospedale di San Giovanni', en: 'The old St John’s Hospital' },
      area: { it: 'Sint-Janshospitaal · Mariastraat (esterno)', en: 'Sint-Janshospitaal · Mariastraat (outside)' },
      directions: {
        it: 'Uscite dal Beghinaggio dal portale principale, attraversate la piazzetta Wijngaardplein e risalite la Katelijnestraat e poi la Mariastraat: i lunghi edifici di mattoni sulla sinistra sono l’antico ospedale.',
        en: 'Leave the Beguinage by the main gate, cross the little Wijngaardplein square and walk up Katelijnestraat and then Mariastraat: the long brick buildings on your left are the old hospital.',
      },
      audio: {
        it: 'Questi edifici di mattoni rossi sono uno degli ospedali più antichi d’Europa: il Sint-Janshospitaal, l’ospedale di San Giovanni, nato nel XII secolo. Per circa ottocento anni qui sono stati curati pellegrini, poveri e malati, prima dalle suore e dai frati, poi dalla città. Ha funzionato come ospedale fino al 1977. Oggi è un museo, ma da fuori potete ancora riconoscere le grandi sale con i tetti a punta, dove i letti erano allineati uno accanto all’altro.',
        en: 'These red-brick buildings are one of the oldest hospitals in Europe: the Sint-Janshospitaal, St John’s Hospital, founded in the twelfth century. For about eight hundred years pilgrims, the poor and the sick were cared for here, first by nuns and friars, then by the city. It worked as a hospital until 1977. Today it is a museum, but from outside you can still make out the great halls with pointed roofs, where beds stood side by side.',
      },
      works: [
        {
          title: { it: 'Hans Memling, il pittore dell’ospedale', en: 'Hans Memling, the hospital’s painter' },
          artist: { it: 'Hans Memling (c. 1435–1494)', en: 'Hans Memling (c. 1435–1494)' },
          date: '1479–1489',
          note: { it: 'I “Primitivi fiamminghi”: i pittori che inventarono il realismo a olio.', en: 'The “Flemish Primitives”: the painters who invented realism in oil.' },
          audio: {
            it: 'All’interno di questo ospedale sono conservati alcuni capolavori di Hans Memling, un pittore nato in Germania che divenne il più famoso artista di Bruges alla fine del Quattrocento. Memling dipinse per l’ospedale grandi pale d’altare e un reliquiario di legno dorato, la Cassa di Sant’Orsola, decorato come una piccola chiesa gotica con le storie della santa. Memling fa parte dei cosiddetti Primitivi fiamminghi, un nome un po’ ingannevole: non erano affatto primitivi! Furono anzi tra i primi a usare con grande maestria la pittura a olio, che permetteva colori brillanti e dettagli minuscoli, come i riflessi su un gioiello o i peli di una pelliccia. I mercanti italiani che vivevano a Bruges, come i Portinari di Firenze, compravano queste opere e le spedivano in Italia, dove gli artisti del Rinascimento le studiavano con ammirazione. Bruges, in quegli anni, era una specie di capitale dell’arte e degli affari del Nord Europa.',
            en: 'Inside this hospital are some masterpieces by Hans Memling, a German-born painter who became the most famous artist in Bruges at the end of the fifteenth century. Memling painted large altarpieces for the hospital and a gilded wooden reliquary, the Shrine of Saint Ursula, decorated like a small Gothic church with scenes from the saint’s life. Memling belongs to the so-called Flemish Primitives, a misleading name: they were not primitive at all! In fact they were among the first to master oil paint, which allowed brilliant colours and tiny details, like reflections on a jewel or the hairs of a fur. The Italian merchants living in Bruges, such as the Portinari of Florence, bought these works and shipped them to Italy, where Renaissance artists studied them with admiration. In those years Bruges was a kind of capital of art and business in Northern Europe.',
          },
        },
      ],
      games: [
        {
          kind: 'match',
          prompt: { it: 'Abbina il pittore fiammingo alla città legata a lui', en: 'Match the Flemish painter to the city linked to him' },
          pairs: [
            [{ it: 'Hans Memling', en: 'Hans Memling' }, { it: 'Bruges', en: 'Bruges' }],
            [{ it: 'Hubert e Jan van Eyck: il Polittico dell’Agnello', en: 'Hubert and Jan van Eyck: the Ghent Altarpiece' }, { it: 'Gand', en: 'Ghent' }],
            [{ it: 'Pieter Bruegel il Vecchio', en: 'Pieter Bruegel the Elder' }, { it: 'Bruxelles, dove è sepolto', en: 'Brussels, where he is buried' }],
          ],
        },
      ],
    },
    {
      id: 'onze-lieve-vrouw',
      galleries: ['onze-lieve-vrouwekerk', 'onze lieve vrouw', 'nostra signora', 'our lady', 'chiesa', 'church', 'campanile', 'michelangelo', 'madonna', 'bonifacius', 'bonifacio', 'gruuthuse'],
      floor: 'centro',
      pin: g.pin(51.2051, 3.2244),
      minutes: 12,
      title: { it: 'Nostra Signora e il ponte di San Bonifacio', en: 'Our Lady and St Boniface Bridge' },
      area: { it: 'Onze-Lieve-Vrouwekerk · Bonifaciusbrug (esterno)', en: 'Onze-Lieve-Vrouwekerk · Bonifaciusbrug (outside)' },
      directions: {
        it: 'Di fronte all’ospedale svetta l’enorme campanile di mattoni. Girate a destra intorno alla chiesa, nel giardinetto, fino al piccolo ponte di pietra sul canale: il ponte di San Bonifacio.',
        en: 'Opposite the hospital rises the huge brick tower. Walk right around the church, through the little garden, to the small stone bridge over the canal: St Boniface Bridge.',
      },
      audio: {
        it: 'Alzate la testa: il campanile della chiesa di Nostra Signora è alto circa 115 metri ed è la costruzione più alta di Bruges. È anche una delle torri in mattoni più alte del mondo. Il mattone, qui, non è una scelta povera: nelle Fiandre la pietra scarseggiava, mentre l’argilla abbondava, e i costruttori fiamminghi impararono a usarla per edifici grandiosi. Per secoli questo campanile è servito anche da faro per le navi che si avvicinavano alla costa.',
        en: 'Look up: the tower of the Church of Our Lady is about 115 metres tall and is the highest structure in Bruges. It is also one of the tallest brick towers in the world. Brick here was no cheap option: Flanders had little stone but plenty of clay, and Flemish builders learned to use it for grand buildings. For centuries this tower also served as a landmark for ships approaching the coast.',
      },
      works: [
        {
          title: { it: 'Una Madonna di Michelangelo… a Bruges', en: 'A Michelangelo Madonna… in Bruges' },
          artist: { it: 'Michelangelo Buonarroti', en: 'Michelangelo Buonarroti' },
          date: 'c. 1504',
          note: { it: 'L’unica scultura di Michelangelo uscita dall’Italia mentre lui era vivo.', en: 'The only Michelangelo sculpture to leave Italy in his lifetime.' },
          audio: {
            it: 'Dentro questa chiesa c’è una sorpresa italiana: una Madonna con il Bambino in marmo bianco, scolpita da Michelangelo intorno al 1504, negli stessi anni del David. La comprò una ricca famiglia di mercanti di stoffe di Bruges, i Mouscron, e la donò alla chiesa. È l’unica scultura di Michelangelo che lasciò l’Italia mentre l’artista era ancora vivo. La sua storia è avventurosa: alla fine del Settecento i soldati francesi la portarono a Parigi, e tornò a Bruges solo dopo la caduta di Napoleone. Nel 1944, durante la ritirata, i nazisti la rubarono di nuovo e la nascosero in una miniera di sale in Austria, insieme a migliaia di opere d’arte. Fu ritrovata dai “Monuments Men”, il gruppo di soldati e storici dell’arte alleati incaricati di salvare il patrimonio europeo, e riportata a casa. La nostra visita è solo all’aperto, ma è bello sapere che un pezzo di Firenze vive qui, a pochi metri da voi.',
            en: 'Inside this church there is an Italian surprise: a white marble Madonna and Child carved by Michelangelo around 1504, the same years as the David. A wealthy family of Bruges cloth merchants, the Mouscrons, bought it and gave it to the church. It is the only sculpture by Michelangelo to leave Italy while the artist was still alive. Its story is an adventure: at the end of the eighteenth century French soldiers took it to Paris, and it came back to Bruges only after Napoleon’s fall. In 1944, during their retreat, the Nazis stole it again and hid it in a salt mine in Austria, along with thousands of artworks. It was found by the “Monuments Men”, the group of Allied soldiers and art historians tasked with saving Europe’s heritage, and brought home. Our tour is outdoors only, but it is nice to know that a piece of Florence lives here, a few metres from you.',
          },
        },
        {
          title: { it: 'Il ponte “medievale” del 1910', en: 'The “medieval” bridge of 1910' },
          date: '1910',
          note: { it: 'Sembra antichissimo, ma è più giovane dei vostri bisnonni.', en: 'It looks ancient, but it is younger than your great-grandparents.' },
          audio: {
            it: 'Ora guardate il piccolo ponte di pietra sul canale, con il palazzo Gruuthuse sullo sfondo: è il ponte di San Bonifacio, uno dei punti più romantici di Bruges. Sembra uscito dal Medioevo, vero? In realtà è stato costruito nel 1910. Nell’Ottocento Bruges era diventata una città povera e silenziosa, quasi dimenticata. Poi scrittori e viaggiatori, soprattutto inglesi, la riscoprirono e la descrissero come una città sognante, ferma nel tempo. La città capì che il suo aspetto medievale era un tesoro e cominciò a restaurare, e a volte a reinventare, i suoi edifici in stile gotico. Il palazzo alle spalle del ponte, invece, è autentico: apparteneva ai signori di Gruuthuse, che avevano il diritto di tassare il “gruut”, una miscela di erbe usata per fare la birra prima del luppolo. Una famiglia diventata ricchissima grazie alla birra: siamo proprio in Belgio!',
            en: 'Now look at the little stone bridge over the canal, with the Gruuthuse palace behind it: this is St Boniface Bridge, one of the most romantic spots in Bruges. It looks straight out of the Middle Ages, doesn’t it? In fact it was built in 1910. In the nineteenth century Bruges had become a poor, quiet, almost forgotten city. Then writers and travellers, especially British ones, rediscovered it and described it as a dreamy city frozen in time. The city realised that its medieval look was a treasure and began to restore, and sometimes reinvent, its buildings in Gothic style. The palace behind the bridge, on the other hand, is genuine: it belonged to the lords of Gruuthuse, who had the right to tax “gruut”, a herb mixture used to make beer before hops. A family that grew rich thanks to beer: we really are in Belgium!',
          },
        },
      ],
      games: [
        {
          kind: 'quiz',
          questions: [
            {
              q: { it: 'Quando è stato costruito il ponte di San Bonifacio?', en: 'When was St Boniface Bridge built?' },
              options: [{ it: 'Nel 1302', en: 'In 1302' }, { it: 'Nel 1504', en: 'In 1504' }, { it: 'Nel 1910', en: 'In 1910' }],
              answer: 2,
              why: { it: 'Sembra medievale, ma fa parte della “riscoperta” gotica di Bruges.', en: 'It looks medieval, but it is part of Bruges’ Gothic “rediscovery”.' },
            },
            {
              q: { it: 'Chi riportò a Bruges la Madonna di Michelangelo dopo la Seconda guerra mondiale?', en: 'Who brought Michelangelo’s Madonna back to Bruges after the Second World War?' },
              options: [{ it: 'I Monuments Men', en: 'The Monuments Men' }, { it: 'Napoleone', en: 'Napoleon' }, { it: 'La famiglia Mouscron', en: 'The Mouscron family' }],
              answer: 0,
              why: { it: 'La ritrovarono in una miniera di sale in Austria.', en: 'They found it in a salt mine in Austria.' },
            },
          ],
        },
      ],
    },
    {
      id: 'dijver',
      galleries: ['dijver', 'rozenhoedkaai', 'rosario', 'rosary', 'canale', 'canal', 'collegio d’europa', 'college of europe', 'groeninge', 'foto', 'photo'],
      floor: 'centro',
      pin: g.pin(51.2066, 3.2266),
      minutes: 10,
      title: { it: 'Il Dijver e il Molo del Rosario', en: 'The Dijver and the Rosary Quay' },
      area: { it: 'Dijver · Rozenhoedkaai', en: 'Dijver · Rozenhoedkaai' },
      directions: {
        it: 'Tornate sulla strada e seguite il canale verso destra lungo il Dijver, il viale alberato. Alla fine arrivate al Rozenhoedkaai, l’angolo con la vista sui canali e sul Beffroi.',
        en: 'Return to the street and follow the canal to the right along the Dijver, the tree-lined quay. At its end you reach the Rozenhoedkaai, the corner with the view of the canals and the Belfry.',
      },
      audio: {
        it: 'Bruges è chiamata la “Venezia del Nord”. I suoi canali, che qui si chiamano “reien”, erano le strade del commercio: le merci arrivavano dal mare su piccole barche fino al centro della città. Lungo il Dijver, dove state camminando, si affacciano musei e antichi palazzi. Il punto in cui il canale gira è il Rozenhoedkaai, il Molo del Rosario: probabilmente è l’angolo più fotografato di Bruges, con le case che si specchiano nell’acqua e il Beffroi che spunta sullo sfondo. Prendetevi un minuto per la vostra foto!',
        en: 'Bruges is called the “Venice of the North”. Its canals, here called “reien”, were the roads of trade: goods came in from the sea on small boats right into the city centre. Along the Dijver, where you are walking, there are museums and old mansions. The spot where the canal bends is the Rozenhoedkaai, the Rosary Quay: it is probably the most photographed corner of Bruges, with houses reflected in the water and the Belfry rising behind them. Take a minute for your photo!',
      },
      works: [
        {
          title: { it: 'Il Collegio d’Europa', en: 'The College of Europe' },
          date: '1949',
          note: { it: 'Qui si formano molti futuri funzionari e diplomatici dell’Unione Europea.', en: 'Many future EU officials and diplomats are trained here.' },
          audio: {
            it: 'Lungo il Dijver c’è un indirizzo importante per voi, che a Bruxelles simulerete il Parlamento Europeo: è la sede del Collegio d’Europa. Fu fondato nel 1949, quando l’Europa era ancora piena di macerie dopo la Seconda guerra mondiale. L’idea era semplice e coraggiosa: far studiare e vivere insieme giovani laureati di Paesi che pochi anni prima erano nemici, perché imparassero a lavorare per un progetto comune. Il Collegio nacque sull’onda del Congresso dell’Aia del 1948, il grande incontro dei movimenti europeisti. Oggi ogni anno centinaia di studenti di tutta Europa e del mondo seguono qui master in diritto, economia, politica e relazioni internazionali europee, e molti di loro diventano funzionari della Commissione, del Parlamento o diplomatici. Ogni anno di corso prende il nome di un grande europeo, come Winston Churchill, Altiero Spinelli o Simone Veil. Chissà: magari fra qualche anno uno di voi studierà proprio qui.',
            en: 'Along the Dijver there is an important address for you, who will be simulating the European Parliament in Brussels: the seat of the College of Europe. It was founded in 1949, when Europe was still full of rubble after the Second World War. The idea was simple and brave: to have young graduates from countries that had been enemies a few years earlier study and live together, so they would learn to work for a common project. The College was born in the wake of the 1948 Congress of The Hague, the great meeting of the pro-European movements. Today hundreds of students from all over Europe and the world come here every year for master’s degrees in European law, economics, politics and international relations, and many of them go on to work for the Commission, the Parliament or as diplomats. Each academic year is named after a great European, such as Winston Churchill, Altiero Spinelli or Simone Veil. Who knows: perhaps in a few years one of you will study right here.',
          },
        },
      ],
      games: [
        {
          kind: 'hunt',
          prompt: { it: 'Dal Rozenhoedkaai, riesci a vedere…', en: 'From the Rozenhoedkaai, can you spot…' },
          items: [
            { it: 'La cima del Beffroi', en: 'The top of the Belfry' },
            { it: 'Una barca turistica sul canale', en: 'A tour boat on the canal' },
            { it: 'Una casa con il tetto “a gradini”', en: 'A house with a “stepped” gable' },
            { it: 'Una finestra che tocca quasi l’acqua', en: 'A window almost touching the water' },
          ],
        },
      ],
    },
    {
      id: 'vismarkt',
      galleries: ['vismarkt', 'mercato del pesce', 'fish market', 'pesce', 'fish', 'huidenvettersplein', 'conciatori', 'tanners'],
      floor: 'centro',
      pin: g.pin(51.2071, 3.2285),
      minutes: 7,
      title: { it: 'Il Mercato del Pesce', en: 'The Fish Market' },
      area: { it: 'Vismarkt · Huidenvettersplein', en: 'Vismarkt · Huidenvettersplein' },
      directions: {
        it: 'Dal Rozenhoedkaai passate nella piccola piazza alle spalle (Huidenvettersplein, la piazza dei conciatori) e proseguite pochi passi fino al porticato con le colonne: il Vismarkt.',
        en: 'From the Rozenhoedkaai go into the small square behind it (Huidenvettersplein, the tanners’ square) and walk a few steps to the colonnade: the Vismarkt.',
      },
      audio: {
        it: 'Questo porticato con le colonne è il Vismarkt, il mercato del pesce, costruito nel 1821. Il pesce arrivava fresco dal Mare del Nord, a una quindicina di chilometri da qui, e veniva venduto sui banconi di pietra. Ancora oggi, alcune mattine, qui si vende pesce, e negli altri giorni ci sono bancarelle di artigiani. La piazzetta che avete appena attraversato, invece, era il regno dei conciatori di pelli: un mestiere puzzolente, che si faceva vicino all’acqua. Le città medievali erano organizzate così: ogni mestiere aveva la sua corporazione, la sua sede e spesso la sua piazza. Le corporazioni stabilivano prezzi, regole e qualità del lavoro, e avevano un grande potere politico.',
        en: 'This colonnade is the Vismarkt, the fish market, built in 1821. Fish came in fresh from the North Sea, about fifteen kilometres away, and was sold on the stone counters. Some mornings fish is still sold here today, and on other days there are craft stalls. The little square you just crossed, on the other hand, was the domain of the tanners: a smelly trade, carried out near the water. Medieval cities were organised like this: each trade had its guild, its hall and often its own square. The guilds set prices, rules and quality standards, and they had great political power.',
      },
      works: [],
      games: [
        {
          kind: 'match',
          prompt: { it: 'Abbina la parola fiamminga al suo significato', en: 'Match the Flemish word to its meaning' },
          pairs: [
            [{ it: 'Vis', en: 'Vis' }, { it: 'Pesce', en: 'Fish' }],
            [{ it: 'Markt', en: 'Markt' }, { it: 'Mercato / piazza', en: 'Market / square' }],
            [{ it: 'Kerk', en: 'Kerk' }, { it: 'Chiesa', en: 'Church' }],
            [{ it: 'Brug', en: 'Brug' }, { it: 'Ponte', en: 'Bridge' }],
          ],
        },
      ],
    },
    {
      id: 'burg',
      galleries: ['burg', 'municipio', 'stadhuis', 'town hall', 'city hall', 'sangue', 'holy blood', 'heilig bloed', 'basilica', 'brugse vrije', 'blinde ezelstraat', 'asino cieco', 'blind donkey'],
      floor: 'centro',
      pin: g.pin(51.2083, 3.2263),
      minutes: 15,
      title: { it: 'Il Burg: il cuore del potere', en: 'The Burg: the heart of power' },
      area: { it: 'Burg · Municipio e Basilica del Sacro Sangue (esterno)', en: 'Burg · Town Hall and Basilica of the Holy Blood (outside)' },
      directions: {
        it: 'Dal Vismarkt imboccate la stradina sotto l’arco dorato: si chiama Blinde Ezelstraat, la “via dell’asino cieco”. Sbucate sul Burg, la piazza con il Municipio gotico.',
        en: 'From the Vismarkt take the narrow lane under the golden arch: it is called Blinde Ezelstraat, “Blind Donkey Street”. You come out on the Burg, the square with the Gothic Town Hall.',
      },
      audio: {
        it: 'Benvenuti sul Burg, la piazza del potere. Il nome significa “castello”: qui, più di mille anni fa, i conti delle Fiandre costruirono una fortezza per difendersi dalle incursioni dei Vichinghi, e intorno a essa nacque la città. Oggi sul Burg si affacciano edifici di epoche diverse: il Municipio gotico, la Basilica del Sacro Sangue nell’angolo, il palazzo della Franchigia di Bruges con le decorazioni dorate. Ogni edificio racconta un pezzo del governo della città.',
        en: 'Welcome to the Burg, the square of power. The name means “castle”: here, more than a thousand years ago, the counts of Flanders built a fortress to defend themselves against Viking raids, and the city grew up around it. Today the Burg is lined with buildings from different eras: the Gothic Town Hall, the Basilica of the Holy Blood in the corner, the palace of the Liberty of Bruges with its gilded decorations. Each building tells part of the story of how the city was governed.',
      },
      works: [
        {
          title: { it: 'Il Municipio gotico', en: 'The Gothic Town Hall' },
          date: '1376–1421',
          note: { it: 'Uno dei municipi gotici più antichi dei Paesi Bassi meridionali.', en: 'One of the oldest Gothic town halls in the Southern Low Countries.' },
          audio: {
            it: 'Guardate la facciata bianca del Municipio, con le torrette, le finestre slanciate e le file di statue. Fu costruito tra il 1376 e il 1421 ed è uno dei municipi gotici più antichi della regione: un modello per molti altri, compreso quello di Bruxelles. Le statue rappresentano i conti e le contesse delle Fiandre e alcuni santi: quelle originali furono distrutte dai rivoluzionari francesi alla fine del Settecento, e quelle che vedete sono state rifatte più tardi. Il messaggio di questo edificio è chiaro: la città era ricca e orgogliosa, e voleva mostrare che si governava da sola, con i suoi consiglieri e i suoi borgomastri, anche se riconosceva l’autorità del conte. Dentro c’è una sala gotica con un soffitto di legno spettacolare, dove ancora oggi si celebrano i matrimoni. Ecco un collegamento con il vostro viaggio: per secoli le città fiamminghe hanno difeso i loro “privilegi”, cioè i diritti scritti che limitavano il potere del sovrano. È una delle radici dell’idea europea di Stato di diritto: anche chi comanda deve rispettare delle regole.',
            en: 'Look at the white façade of the Town Hall, with its turrets, tall windows and rows of statues. It was built between 1376 and 1421 and is one of the oldest Gothic town halls in the region: a model for many others, including the one in Brussels. The statues represent the counts and countesses of Flanders and some saints: the originals were destroyed by French revolutionaries at the end of the eighteenth century, and those you see were remade later. The message of this building is clear: the city was rich and proud, and wanted to show that it governed itself, with its councillors and burgomasters, even while recognising the count’s authority. Inside there is a Gothic hall with a spectacular wooden ceiling, where weddings are still held today. Here is a link with your trip: for centuries the Flemish cities defended their “privileges”, the written rights that limited the ruler’s power. It is one of the roots of the European idea of the rule of law: even those in charge must respect the rules.',
          },
        },
        {
          title: { it: 'La Basilica del Sacro Sangue', en: 'The Basilica of the Holy Blood' },
          date: { it: 'XII secolo', en: '12th century' },
          note: { it: 'Ogni anno, nel giorno dell’Ascensione, la reliquia attraversa la città in processione.', en: 'Every year on Ascension Day the relic is carried through the city in procession.' },
          audio: {
            it: 'Nell’angolo della piazza c’è un edificio piccolo ma ricchissimo, con la facciata decorata e dorata: è la Basilica del Sacro Sangue. È formata da due cappelle sovrapposte: quella in basso, romanica, è del XII secolo, scura e massiccia; quella in alto è stata ricostruita in stile gotico. Qui si conserva una reliquia che, secondo la tradizione, contiene alcune gocce del sangue di Cristo, portata da Gerusalemme dal conte Thierry d’Alsazia dopo una crociata. Gli storici pensano che sia arrivata più tardi, ma per Bruges la reliquia è diventata un simbolo. Ogni anno, nel giorno dell’Ascensione, migliaia di figuranti in costume sfilano per la città nella Processione del Sacro Sangue, riconosciuta dall’UNESCO come patrimonio culturale immateriale. Un ultimo dettaglio: dove oggi c’è l’albergo sul lato della piazza sorgeva la grande cattedrale di San Donaziano, abbattuta dai francesi nel 1799. Lì era sepolto il pittore Jan van Eyck.',
            en: 'In the corner of the square there is a small but lavish building with a decorated, gilded façade: the Basilica of the Holy Blood. It is made of two chapels, one on top of the other: the lower one, Romanesque, dates from the twelfth century, dark and massive; the upper one was rebuilt in Gothic style. It holds a relic which, according to tradition, contains a few drops of Christ’s blood, brought from Jerusalem by Count Thierry of Alsace after a crusade. Historians think it arrived later, but for Bruges the relic has become a symbol. Every year on Ascension Day thousands of costumed participants parade through the city in the Procession of the Holy Blood, recognised by UNESCO as intangible cultural heritage. One last detail: where the hotel now stands on one side of the square, there was once the great Cathedral of St Donatian, pulled down by the French in 1799. The painter Jan van Eyck was buried there.',
          },
        },
      ],
      games: [
        {
          kind: 'hunt',
          prompt: { it: 'Sul Burg, trova:', en: 'On the Burg, find:' },
          items: [
            { it: 'L’arco dorato della via dell’asino cieco', en: 'The golden arch of Blind Donkey Street' },
            { it: 'Una statua di un conte o una contessa sulla facciata del Municipio', en: 'A statue of a count or countess on the Town Hall façade' },
            { it: 'Una figura dorata sulla facciata della Basilica', en: 'A gilded figure on the Basilica’s façade' },
            { it: 'Il leone delle Fiandre (su una bandiera o uno stemma)', en: 'The Lion of Flanders (on a flag or coat of arms)' },
          ],
        },
      ],
    },
    {
      id: 'markt',
      galleries: ['markt', 'beffroi', 'belfort', 'belfry', 'torre', 'tower', 'campane', 'bells', 'carillon', 'breydel', 'de coninck', 'provinciaal hof', 'speroni d’oro', 'golden spurs'],
      floor: 'centro',
      pin: g.pin(51.2088, 3.2243),
      minutes: 22,
      title: { it: 'Il Markt e il Beffroi', en: 'The Markt and the Belfry' },
      area: { it: 'Markt · Belfort (esterno)', en: 'Markt · Belfort (outside)' },
      directions: {
        it: 'Dal Burg prendete la Breidelstraat, la via piena di negozi di cioccolato e pizzi: in due minuti si apre davanti a voi la grande piazza del Markt.',
        en: 'From the Burg take Breidelstraat, the street full of chocolate and lace shops: in two minutes the great Markt square opens up in front of you.',
      },
      audio: {
        it: 'Eccoci nella piazza più grande di Bruges, il Markt. Per secoli qui si è tenuto il mercato, si annunciavano le leggi, si facevano tornei e, purtroppo, anche esecuzioni pubbliche. Le case colorate con i tetti a gradoni, oggi piene di ristoranti, erano le sedi delle corporazioni e dei mercanti. Sul lato est c’è il grande palazzo neogotico della Provincia, costruito tra fine Ottocento e inizio Novecento dove un tempo sorgeva un mercato coperto sopra un canale: le barche entravano fin dentro l’edificio per scaricare le merci. E poi c’è lui, il protagonista: il Beffroi.',
        en: 'Here we are in the biggest square in Bruges, the Markt. For centuries this was where the market was held, laws were announced, tournaments were staged and, sadly, public executions took place. The colourful houses with stepped gables, now full of restaurants, were the halls of guilds and merchants. On the east side stands the great neo-Gothic Provincial Court, built in the late nineteenth and early twentieth century where there was once a covered market over a canal: boats sailed right into the building to unload their goods. And then there is the star of the show: the Belfry.',
      },
      works: [
        {
          title: { it: 'Il Beffroi, la torre della libertà cittadina', en: 'The Belfry, tower of civic freedom' },
          date: { it: 'dal XIII secolo', en: 'from the 13th century' },
          note: { it: '83 metri, 366 gradini, 47 campane. Patrimonio UNESCO con i beffroi di Belgio e Francia.', en: '83 metres, 366 steps, 47 bells. UNESCO World Heritage with the belfries of Belgium and France.' },
          audio: {
            it: 'Il Beffroi è alto 83 metri e per arrivare in cima bisogna salire 366 gradini. Lo noterete forse guardandolo bene: pende leggermente, di circa un metro, verso est. Ma perché una città costruisce una torre così alta che non è una chiesa? Il beffroi era il simbolo della libertà dei cittadini. Nella torre si conservavano, sotto chiave, i documenti con i privilegi della città e il suo tesoro; dalla cima le sentinelle sorvegliavano i dintorni per avvistare incendi o nemici; e le campane scandivano la vita di tutti: l’apertura delle porte, l’inizio e la fine del lavoro, gli allarmi. Mentre i campanili delle chiese appartenevano alla Chiesa e i castelli ai nobili, il beffroi apparteneva alla città. Oggi la torre ospita un carillon di 47 campane, che suona melodie per tutta la giornata: se siete fortunati, sentirete un concerto del carillonneur, il musicista che lo suona con una specie di tastiera, usando i pugni e i piedi. Nel 1999 l’UNESCO ha inserito i beffroi del Belgio e della Francia nel Patrimonio dell’Umanità.',
            en: 'The Belfry is 83 metres tall, and you need to climb 366 steps to reach the top. If you look carefully you may notice that it leans slightly, by about a metre, towards the east. But why would a city build such a tall tower that is not a church? The belfry was the symbol of the citizens’ freedom. The tower kept, under lock and key, the documents with the city’s privileges and its treasury; from the top watchmen looked out for fires or enemies; and the bells marked everyone’s day: the opening of the gates, the start and end of work, alarms. While church towers belonged to the Church and castles to the nobles, the belfry belonged to the city. Today the tower houses a carillon of 47 bells that plays tunes throughout the day: if you are lucky, you will hear a concert by the carillonneur, the musician who plays it with a kind of keyboard, using fists and feet. In 1999 UNESCO added the belfries of Belgium and France to the World Heritage list.',
          },
        },
        {
          title: { it: 'Breydel e De Coninck e la battaglia degli Speroni d’oro', en: 'Breydel, De Coninck and the Battle of the Golden Spurs' },
          artist: { it: 'Statua di Paul de Vigne', en: 'Statue by Paul de Vigne' },
          date: '1302 · 1887',
          note: { it: 'L’11 luglio è la festa della Comunità fiamminga.', en: '11 July is the holiday of the Flemish Community.' },
          audio: {
            it: 'Al centro della piazza ci sono due uomini di bronzo: Jan Breydel, un macellaio, e Pieter de Coninck, un tessitore. Nel 1302 le Fiandre erano occupate dal re di Francia. All’alba del 18 maggio, i ribelli di Bruges attaccarono i soldati francesi che dormivano in città: per riconoscere i nemici, chiedevano di pronunciare una frase in fiammingo, “schild en vriend”, scudo e amico, difficilissima per un francese. È il cosiddetto Mattutino di Bruges. Pochi mesi dopo, l’11 luglio 1302, vicino alla città di Kortrijk, un esercito di artigiani e contadini fiamminghi a piedi sconfisse la potente cavalleria francese. Dopo la battaglia furono raccolti centinaia di speroni d’oro dei cavalieri caduti: per questo si chiama battaglia degli Speroni d’oro. Ancora oggi l’11 luglio è la festa della Comunità fiamminga del Belgio. La statua fu inaugurata nel 1887, quando in Belgio cresceva il movimento per i diritti della lingua olandese. Ricordatelo a Bruxelles: il Belgio ha tre lingue ufficiali, olandese, francese e tedesco, e la convivenza fra comunità diverse è una delle sue sfide più grandi, proprio come in Europa.',
            en: 'In the middle of the square stand two bronze men: Jan Breydel, a butcher, and Pieter de Coninck, a weaver. In 1302 Flanders was occupied by the King of France. At dawn on 18 May, the rebels of Bruges attacked the French soldiers sleeping in the city: to recognise their enemies, they made people say a phrase in Flemish, “schild en vriend”, shield and friend, which was extremely hard for a Frenchman to pronounce. This is known as the Bruges Matins. A few months later, on 11 July 1302, near the town of Kortrijk, an army of Flemish craftsmen and peasants on foot defeated the mighty French cavalry. After the battle hundreds of golden spurs were collected from the fallen knights: that is why it is called the Battle of the Golden Spurs. To this day 11 July is the holiday of Belgium’s Flemish Community. The statue was unveiled in 1887, when the movement for the rights of the Dutch language was growing in Belgium. Remember this in Brussels: Belgium has three official languages, Dutch, French and German, and getting different communities to live together is one of its greatest challenges, just as it is for Europe.',
          },
        },
      ],
      games: [
        {
          kind: 'quiz',
          questions: [
            {
              q: { it: 'Quanti gradini ha il Beffroi di Bruges?', en: 'How many steps does the Bruges Belfry have?' },
              options: [{ it: '183', en: '183' }, { it: '366', en: '366' }, { it: '1.302', en: '1,302' }],
              answer: 1,
              why: { it: 'Uno per ogni giorno di un anno bisestile!', en: 'One for every day of a leap year!' },
            },
            {
              q: { it: 'Cosa custodiva il beffroi?', en: 'What did the belfry keep safe?' },
              options: [
                { it: 'I documenti dei privilegi della città', en: 'The documents of the city’s privileges' },
                { it: 'Le reliquie dei santi', en: 'The relics of the saints' },
                { it: 'Le armi del conte', en: 'The count’s weapons' },
              ],
              answer: 0,
              why: { it: 'Era il simbolo dell’autogoverno dei cittadini.', en: 'It was the symbol of the citizens’ self-government.' },
            },
            {
              q: { it: 'Che cosa ricorda l’11 luglio 1302?', en: 'What does 11 July 1302 commemorate?' },
              options: [
                { it: 'La fondazione di Bruges', en: 'The founding of Bruges' },
                { it: 'La battaglia degli Speroni d’oro', en: 'The Battle of the Golden Spurs' },
                { it: 'L’arrivo della reliquia del Sacro Sangue', en: 'The arrival of the Holy Blood relic' },
              ],
              answer: 1,
              why: { it: 'Fanti fiamminghi contro cavalieri francesi, vicino a Kortrijk.', en: 'Flemish foot soldiers against French knights, near Kortrijk.' },
            },
          ],
        },
      ],
    },
    {
      id: 'beurs',
      galleries: ['ter beurze', 'beurs', 'borsa', 'bourse', 'stock exchange', 'beursplein', 'vlamingstraat', 'genovesi', 'genoese', 'frietmuseum', 'patatine', 'fries', 'mercanti', 'merchants'],
      floor: 'centro',
      pin: g.pin(51.2106, 3.2234),
      minutes: 10,
      title: { it: 'Dove è nata la parola “Borsa”', en: 'Where the word “bourse” was born' },
      area: { it: 'Huis ter Beurze · Vlamingstraat', en: 'Huis ter Beurze · Vlamingstraat' },
      directions: {
        it: 'Dall’angolo nord-ovest del Markt prendete la Vlamingstraat: dopo circa cinque minuti, all’incrocio con la Academiestraat, c’è la piccola piazza con la Huis ter Beurze, un edificio gotico con le finestre a punta.',
        en: 'From the north-west corner of the Markt take Vlamingstraat: after about five minutes, at the corner with Academiestraat, there is the small square with the Huis ter Beurze, a Gothic building with pointed windows.',
      },
      audio: {
        it: 'Questa piccola piazza è stata, per secoli, uno dei centri degli affari d’Europa. Nel Medioevo Bruges era il grande mercato del Nord: qui arrivavano lana dall’Inghilterra, vino dalla Francia, pellicce e legname dal Baltico, spezie e seta dall’Italia e dall’Oriente. Ogni “nazione” di mercanti stranieri aveva la sua sede, chiamata loggia: i genovesi, i veneziani, i fiorentini, i mercanti spagnoli e quelli tedeschi della Lega Anseatica.',
        en: 'For centuries this little square was one of Europe’s business centres. In the Middle Ages Bruges was the great market of the North: wool arrived from England, wine from France, furs and timber from the Baltic, spices and silk from Italy and the East. Each “nation” of foreign merchants had its own headquarters, called a lodge: the Genoese, the Venetians, the Florentines, Spanish merchants and the Germans of the Hanseatic League.',
      },
      works: [
        {
          title: { it: 'Huis ter Beurze: la prima “Borsa”', en: 'Huis ter Beurze: the first “bourse”' },
          date: { it: 'XIII–XV secolo', en: '13th–15th century' },
          note: { it: 'Dal nome della famiglia Van der Beurze vengono “Borsa”, “bourse”, “beurs”.', en: 'From the Van der Beurze family name come “borsa”, “bourse”, “beurs”.' },
          audio: {
            it: 'L’edificio gotico che vedete era la locanda della famiglia Van der Beurze, che ospitava i mercanti e li aiutava a fare affari. Sulla piazza davanti alla locanda, i mercanti italiani si incontravano ogni giorno per scambiarsi informazioni, fissare i prezzi, cambiare monete e firmare lettere di cambio, una specie di antenato dell’assegno, inventato proprio dai banchieri italiani. Andare “alla Beurze” diventò un modo di dire, e così il nome di questa famiglia è diventato la parola per indicare il mercato finanziario in molte lingue: Borsa in italiano, bourse in francese, beurs in olandese, Börse in tedesco. Accanto c’era la loggia dei fiorentini, e quella dei veneziani era sulla stessa piazza. Poco più avanti, nella Vlamingstraat, c’è la loggia dei genovesi, costruita alla fine del Trecento. Indovinate cosa ospita oggi? Un museo delle patatine fritte! Pensateci: già seicento anni fa, Bruges era una città internazionale, dove si parlavano decine di lingue e dove italiani, tedeschi, inglesi e fiamminghi collaboravano seguendo regole comuni per il commercio. Un piccolo mercato unico europeo, molto prima dell’Unione Europea.',
            en: 'The Gothic building you see was the inn of the Van der Beurze family, who hosted merchants and helped them do business. On the square in front of the inn, Italian merchants met every day to exchange news, set prices, change money and sign bills of exchange, a kind of ancestor of the cheque, invented by Italian bankers. Going “to the Beurze” became a figure of speech, and so this family’s name became the word for the financial market in many languages: borsa in Italian, bourse in French, beurs in Dutch, Börse in German. Next door was the Florentine lodge, and the Venetian one stood on the same square. A little further along Vlamingstraat is the Genoese lodge, built at the end of the fourteenth century. Guess what it houses today? A museum of French fries! Think about it: six hundred years ago Bruges was already an international city, where dozens of languages were spoken and Italians, Germans, English and Flemish worked together following common rules for trade. A small European single market, long before the European Union.',
          },
        },
      ],
      games: [
        {
          kind: 'match',
          prompt: { it: 'Abbina la merce alla sua provenienza nella Bruges medievale', en: 'Match each good to where it came from in medieval Bruges' },
          pairs: [
            [{ it: 'Lana', en: 'Wool' }, { it: 'Inghilterra', en: 'England' }],
            [{ it: 'Vino', en: 'Wine' }, { it: 'Francia', en: 'France' }],
            [{ it: 'Pellicce e legname', en: 'Furs and timber' }, { it: 'Mar Baltico', en: 'Baltic Sea' }],
            [{ it: 'Seta e spezie', en: 'Silk and spices' }, { it: 'Italia e Oriente', en: 'Italy and the East' }],
          ],
        },
      ],
    },
    {
      id: 'jan-van-eyck',
      galleries: ['jan van eyckplein', 'van eyck', 'piazza jan van eyck', 'poortersloge', 'orso', 'bear', 'tolhuis', 'dogana', 'customs', 'spiegelrei', 'anseatica', 'hanseatic'],
      floor: 'centro',
      pin: g.pin(51.2116, 3.2253),
      minutes: 10,
      title: { it: 'Piazza Jan van Eyck e lo Spiegelrei', en: 'Jan van Eyck Square and the Spiegelrei' },
      area: { it: 'Jan van Eyckplein · fine del percorso', en: 'Jan van Eyckplein · end of the route' },
      directions: {
        it: 'Dalla Huis ter Beurze prendete la Academiestraat verso est: in due minuti arrivate alla piazzetta con la statua di Jan van Eyck, dove inizia il canale Spiegelrei.',
        en: 'From the Huis ter Beurze take Academiestraat eastwards: in two minutes you reach the small square with the statue of Jan van Eyck, where the Spiegelrei canal begins.',
      },
      audio: {
        it: 'Ultima tappa: piazza Jan van Eyck. Qui c’era il porto interno di Bruges: le barche arrivavano lungo il canale Spiegelrei e scaricavano le merci davanti alla Tolhuis, la dogana, dove si pagavano le tasse sui prodotti. L’edificio con la torre sottile è la Poortersloge, la loggia dei borghesi, dove i ricchi cittadini si riunivano. Cercate nell’angolo della facciata un piccolo orso: è l’orsetto della loggia, uno dei simboli più amati della città. E lo Spiegelrei, il canale davanti a voi, era il quartiere dei mercanti stranieri, soprattutto quelli della Lega Anseatica.',
        en: 'Last stop: Jan van Eyck Square. This was Bruges’ inner harbour: boats came along the Spiegelrei canal and unloaded their goods in front of the Tolhuis, the customs house, where taxes on goods were paid. The building with the slender tower is the Poortersloge, the burghers’ lodge, where wealthy citizens met. Look for a little bear in the corner of the façade: it is the lodge’s bear, one of the city’s best-loved symbols. And the Spiegelrei, the canal in front of you, was the foreign merchants’ quarter, especially for those of the Hanseatic League.',
      },
      works: [
        {
          title: { it: 'Jan van Eyck e la fine dell’età d’oro', en: 'Jan van Eyck and the end of the golden age' },
          artist: { it: 'Statua del 1878', en: 'Statue from 1878' },
          date: 'c. 1390–1441',
          note: { it: 'Il pittore più celebre di Bruges e l’insabbiamento dello Zwin.', en: 'Bruges’ most famous painter and the silting of the Zwin.' },
          audio: {
            it: 'La statua al centro della piazza rappresenta Jan van Eyck, il più celebre dei pittori fiamminghi, che visse e morì a Bruges. Lavorò per il duca di Borgogna Filippo il Buono, che lo mandò anche in missione diplomatica in Portogallo. Van Eyck firmava i suoi quadri con un motto: “come posso”, cioè “faccio del mio meglio”. A Gand vedrete il suo capolavoro più famoso. Ma perché Bruges, così ricca, oggi è una piccola città? Il segreto è l’acqua. Bruges era collegata al mare da un’insenatura, lo Zwin. Dal Quattrocento lo Zwin cominciò a riempirsi di sabbia e le navi non riuscirono più ad arrivare. I mercanti si trasferirono ad Anversa e Bruges si addormentò per quasi quattro secoli. Proprio per questo il suo centro medievale si è conservato così bene, tanto che nel 2000 è stato dichiarato Patrimonio dell’Umanità dall’UNESCO. Oggi Bruges ha di nuovo un grande porto, Zeebrugge, sulla costa. Complimenti: avete finito il percorso! Controllate l’ora del ritrovo; se avete tempo, guardate gli extra.',
            en: 'The statue in the middle of the square depicts Jan van Eyck, the most famous Flemish painter, who lived and died in Bruges. He worked for Philip the Good, Duke of Burgundy, who even sent him on a diplomatic mission to Portugal. Van Eyck signed his paintings with a motto: “as I can”, meaning “I do my best”. In Ghent you will see his most famous masterpiece. But why is Bruges, once so rich, a small city today? The secret is water. Bruges was linked to the sea by an inlet, the Zwin. From the fifteenth century the Zwin began to silt up and ships could no longer get through. The merchants moved to Antwerp and Bruges fell asleep for almost four centuries. That is exactly why its medieval centre is so well preserved, so much so that in 2000 UNESCO declared it World Heritage. Today Bruges has a big port again, Zeebrugge, on the coast. Well done: you have finished the route! Check the meeting time; if you have time, look at the extras.',
          },
        },
      ],
      games: [
        {
          kind: 'order',
          prompt: { it: 'Metti in ordine la storia di Bruges', en: 'Put the history of Bruges in order' },
          items: [
            { label: { it: 'I conti delle Fiandre costruiscono il castello sul Burg', en: 'The counts of Flanders build the castle on the Burg' }, tag: '~ IX sec.' },
            { label: { it: 'Battaglia degli Speroni d’oro', en: 'Battle of the Golden Spurs' }, tag: '1302' },
            { label: { it: 'Jan van Eyck muore a Bruges', en: 'Jan van Eyck dies in Bruges' }, tag: '1441' },
            { label: { it: 'Fondazione del Collegio d’Europa', en: 'The College of Europe is founded' }, tag: '1949' },
            { label: { it: 'Il centro storico diventa Patrimonio UNESCO', en: 'The old town becomes UNESCO World Heritage' }, tag: '2000' },
          ],
        },
      ],
    },
  ],
  extras: [
    {
      id: 'mulini',
      galleries: ['mulini', 'windmills', 'mulino', 'windmill', 'kruisvest', 'sint-janshuismolen', 'bastioni', 'ramparts'],
      floor: 'centro',
      pin: g.pin(51.2140, 3.2363),
      minutes: 15,
      title: { it: 'I mulini a vento sui bastioni', en: 'The windmills on the ramparts' },
      area: { it: 'Kruisvest · esterno', en: 'Kruisvest · outside' },
      directions: {
        it: 'Dallo Spiegelrei seguite il canale verso est e poi la Carmersstraat fino ai bastioni verdi del Kruisvest (circa 10 minuti a piedi).',
        en: 'From the Spiegelrei follow the canal east and then Carmersstraat to the green ramparts of the Kruisvest (about a 10-minute walk).',
      },
      audio: {
        it: 'Lungo questi bastioni erbosi, dove un tempo correvano le mura della città, ci sono alcuni mulini a vento di legno. Nel Medioevo ce n’erano decine tutt’intorno a Bruges e servivano a macinare il grano per il pane. Uno di questi, il Sint-Janshuismolen, costruito nel Settecento, funziona ancora. Salite sulla collinetta: da qui si vede bene il contrasto tra la campagna piatta delle Fiandre e i campanili della città.',
        en: 'Along these grassy ramparts, where the city walls once ran, stand a few wooden windmills. In the Middle Ages there were dozens all around Bruges, grinding grain for bread. One of them, the Sint-Janshuismolen, built in the eighteenth century, still works. Climb the little mound: from here you can clearly see the contrast between the flat Flemish countryside and the city’s towers.',
      },
      works: [],
      games: [],
    },
    {
      id: 'sint-anna',
      galleries: ['sint-anna', 'sant’anna', 'jeruzalemkerk', 'gerusalemme', 'jerusalem', 'adornes', 'pizzo', 'lace'],
      floor: 'centro',
      pin: g.pin(51.2128, 3.2325),
      minutes: 12,
      title: { it: 'Il quartiere di Sant’Anna e la chiesa di Gerusalemme', en: 'The St Anne quarter and the Jerusalem Church' },
      area: { it: 'Peperstraat · esterno', en: 'Peperstraat · outside' },
      directions: {
        it: 'Attraversate lo Spiegelrei verso est e seguite le indicazioni “Jeruzalemkerk”: è la chiesa con la strana torre a forma di lanterna.',
        en: 'Cross the Spiegelrei eastwards and follow the “Jeruzalemkerk” signs: it is the church with the odd lantern-shaped tower.',
      },
      audio: {
        it: 'Questo quartiere tranquillo era abitato da artigiani e famiglie modeste. La chiesa con la torre a lanterna fu fatta costruire nel Quattrocento dalla famiglia Adornes, di origine genovese, dopo un pellegrinaggio in Terra Santa: si ispira alla chiesa del Santo Sepolcro di Gerusalemme. Ecco un’altra traccia dei mercanti italiani a Bruges! Nelle stradine vicine si lavorava il merletto a tombolo, il famoso pizzo di Bruges, fatto a mano con decine di fuselli.',
        en: 'This quiet quarter was home to craftsmen and modest families. The church with the lantern tower was built in the fifteenth century by the Adornes family, of Genoese origin, after a pilgrimage to the Holy Land: it is inspired by the Church of the Holy Sepulchre in Jerusalem. Another trace of the Italian merchants in Bruges! In the nearby lanes bobbin lace was made, the famous Bruges lace, worked by hand with dozens of bobbins.',
      },
      works: [],
      games: [],
    },
    {
      id: 'sint-salvator',
      galleries: ['sint-salvator', 'san salvatore', 'st saviour', 'cattedrale', 'cathedral', 'steenstraat', 'zand'],
      floor: 'centro',
      pin: g.pin(51.2054, 3.2212),
      minutes: 8,
      title: { it: 'La cattedrale di San Salvatore', en: 'St Saviour’s Cathedral' },
      area: { it: 'Steenstraat · esterno', en: 'Steenstraat · outside' },
      directions: {
        it: 'Dal Markt prendete la Steenstraat, la via dello shopping, verso sud-ovest: dopo circa cinque minuti, sulla sinistra, c’è la grande chiesa di mattoni.',
        en: 'From the Markt take Steenstraat, the shopping street, south-west: after about five minutes, on your left, is the big brick church.',
      },
      audio: {
        it: 'San Salvatore è la chiesa parrocchiale più antica di Bruges, ed è diventata cattedrale solo nel 1834, dopo che i francesi avevano demolito la vecchia cattedrale di San Donaziano sul Burg. Guardate la torre: la parte bassa è medievale, mentre la parte alta, quasi un castello fiabesco, fu aggiunta nell’Ottocento. È un altro esempio di come Bruges abbia “reinventato” il suo Medioevo.',
        en: 'St Saviour’s is the oldest parish church in Bruges, and only became a cathedral in 1834, after the French had demolished the old Cathedral of St Donatian on the Burg. Look at the tower: the lower part is medieval, while the upper part, almost a fairy-tale castle, was added in the nineteenth century. It is another example of how Bruges “reinvented” its Middle Ages.',
      },
      works: [],
      games: [],
    },
  ],
}
