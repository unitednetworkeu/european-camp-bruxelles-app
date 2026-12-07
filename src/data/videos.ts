import type { L } from '../i18n'

export type QuizQ = { q: L; options: L[]; answer: number; why: L }

export type Video = {
  id: string
  emoji: string
  borough: L
  title: L
  hook: L
  youtubeId: string
  deepDive: L[]
  keyDates: { year: string; text: L }[]
  didYouKnow: L
  mun: L
  onSite: L
  quiz: QuizQ[]
}

// Schede dei 7 video "Hotspot Bruxelles" di United Network (BRX_HOTSPOT_01…07), scritte a partire dal parlato dei video.
export const videos: Video[] = [
  {
    id: 'bruxelles',
    emoji: '🇪🇺',
    borough: { it: 'Tutta la città · Quartiere europeo', en: 'Citywide · European Quarter' },
    title: { it: 'Bruxelles, capitale d’Europa', en: 'Brussels, capital of Europe' },
    hook: {
      it: 'Una città più antica del suo Stato, e un Parlamento che ogni mese fa le valigie.',
      en: 'A city older than its country, and a Parliament that packs its bags every month.',
    },
    youtubeId: '',
    deepDive: [
      {
        it: 'Bruxelles nasce intorno al 979, quando viene costruita una fortezza su un’isoletta del fiume Senne. Il nome viene dall’antico “Bruocsella”, cioè “insediamento nella palude”. Trovandosi sulla strada tra Colonia e le città mercantili delle Fiandre, cresce in fretta. Il fiume Senne, invece, oggi non si vede più: nell’Ottocento fu coperto e trasformato in un canale sotterraneo, sopra il quale corrono i grandi viali del centro.',
        en: 'Brussels was born around 979, when a fortress was built on a small island in the river Senne. The name comes from the old “Bruocsella”, meaning “settlement in the marsh”. Lying on the road between Cologne and the merchant cities of Flanders, it grew quickly. The Senne itself can no longer be seen: in the nineteenth century it was covered over and turned into an underground channel, with the centre’s great boulevards running on top.',
      },
      {
        it: 'Il Belgio è molto più giovane della sua capitale: si rende indipendente dai Paesi Bassi con la rivoluzione del 1830 e nel 1831 diventa una monarchia costituzionale con il re Leopoldo I. Oggi la Regione di Bruxelles-Capitale è ufficialmente bilingue, francese e olandese: lo vedrete sui cartelli delle strade, scritti sempre in due lingue.',
        en: 'Belgium is much younger than its capital: it broke away from the Netherlands in the 1830 revolution and in 1831 became a constitutional monarchy under King Leopold I. Today the Brussels-Capital Region is officially bilingual, French and Dutch: you will see it on the street signs, always written in two languages.',
      },
      {
        it: 'Dal 1958 Bruxelles ospita le istituzioni europee: la Commissione (nel palazzo a croce del Berlaymont), il Consiglio dell’UE e il Consiglio europeo, e il Parlamento, con l’emiciclo nel quartiere europeo. Il Parlamento però ha due sedi: le dodici sessioni plenarie mensili si tengono a Strasburgo, scelta dopo la guerra come simbolo della riconciliazione tra Francia e Germania, mentre commissioni, gruppi politici e sessioni aggiuntive lavorano a Bruxelles. Il Segretariato è a Lussemburgo. Questa divisione è scritta nei Trattati: per cambiarla servirebbe l’accordo di tutti i 27 Paesi.',
        en: 'Since 1958 Brussels has hosted the European institutions: the Commission (in the cross-shaped Berlaymont building), the Council of the EU and the European Council, and the Parliament, with its hemicycle in the European Quarter. But Parliament has two seats: the twelve monthly plenary sessions are held in Strasbourg, chosen after the war as a symbol of reconciliation between France and Germany, while committees, political groups and additional sessions work in Brussels. The Secretariat is in Luxembourg. This split is written into the Treaties: changing it would need the agreement of all 27 countries.',
      },
    ],
    keyDates: [
      { year: '979', text: { it: 'Fortezza sull’isola della Senne: nasce Bruxelles', en: 'Fortress on an island in the Senne: Brussels is born' } },
      { year: '1830', text: { it: 'Rivoluzione e indipendenza del Belgio', en: 'Revolution and Belgian independence' } },
      { year: '1831', text: { it: 'Leopoldo I primo re: Bruxelles capitale', en: 'Leopold I first king: Brussels becomes capital' } },
      { year: '1958', text: { it: 'Arrivano le prime istituzioni europee e l’Expo con l’Atomium', en: 'The first European institutions arrive, plus the Expo and the Atomium' } },
    ],
    didYouKnow: {
      it: 'La rivoluzione belga del 1830 iniziò… a teatro! Il 25 agosto, al teatro della Monnaie, il pubblico uscì in strada dopo un’aria d’opera sull’amore per la patria e iniziò la rivolta.',
      en: 'The 1830 Belgian revolution began… at the theatre! On 25 August, at the Monnaie opera house, the audience poured into the street after an aria about love of one’s homeland, and the revolt began.',
    },
    mun: {
      it: 'Il Parlamento Europeo ha votato più volte a favore di una sede unica, per risparmiare soldi e CO₂ ogni mese. Ma decidere spetta ai governi, all’unanimità. Tu da che parte staresti: sede unica a Bruxelles o Strasburgo come simbolo della pace franco-tedesca?',
      en: 'The European Parliament has repeatedly voted in favour of a single seat, to save money and CO₂ every month. But the decision lies with the governments, unanimously. Which side would you take: a single seat in Brussels, or Strasbourg as a symbol of Franco-German peace?',
    },
    onSite: {
      it: 'Nel quartiere europeo, da Place du Luxembourg, guarda la grande facciata di vetro dell’emiciclo del Parlamento. I brussellesi lo chiamano “Caprice des Dieux”, come un formaggio dalla forma simile!',
      en: 'In the European Quarter, from Place du Luxembourg, look at the big glass façade of Parliament’s hemicycle. Locals call it the “Caprice des Dieux”, after a cheese with a similar shape!',
    },
    quiz: [
      {
        q: { it: 'In che anno il Belgio ottiene l’indipendenza?', en: 'When did Belgium become independent?' },
        options: [{ it: '979', en: '979' }, { it: '1830', en: '1830' }, { it: '1958', en: '1958' }],
        answer: 1,
        why: { it: 'Bruxelles esisteva già da più di 800 anni.', en: 'Brussels had already existed for over 800 years.' },
      },
      {
        q: { it: 'Dove si tengono le sessioni plenarie mensili del Parlamento?', en: 'Where are Parliament’s monthly plenary sessions held?' },
        options: [{ it: 'A Bruxelles', en: 'In Brussels' }, { it: 'A Lussemburgo', en: 'In Luxembourg' }, { it: 'A Strasburgo', en: 'In Strasbourg' }],
        answer: 2,
        why: { it: 'Una volta al mese deputati, funzionari e interpreti si spostano a Strasburgo.', en: 'Once a month MEPs, officials and interpreters move to Strasbourg.' },
      },
      {
        q: { it: 'Quale istituzione propone le leggi europee?', en: 'Which institution proposes EU laws?' },
        options: [{ it: 'La Commissione europea', en: 'The European Commission' }, { it: 'Il Parlamento Europeo', en: 'The European Parliament' }, { it: 'Il re del Belgio', en: 'The King of the Belgians' }],
        answer: 0,
        why: { it: 'Poi Parlamento e Consiglio le discutono e le approvano.', en: 'Then Parliament and the Council debate and adopt them.' },
      },
    ],
  },
  {
    id: 'grand-place',
    emoji: '🏛️',
    borough: { it: 'Centro storico', en: 'Old town' },
    title: { it: 'La Grand-Place', en: 'The Grand-Place' },
    hook: {
      it: 'La piazza più bella di Bruxelles è stata quasi cancellata. E ricostruita in pochi anni.',
      en: 'Brussels’ most beautiful square was almost wiped out. And rebuilt in just a few years.',
    },
    youtubeId: '',
    deepDive: [
      {
        it: 'La Grand-Place nasce come mercato nel XII secolo. Tra il Quattrocento e il Seicento prende il suo aspetto monumentale: il Municipio gotico, con la torre alta 96 metri e in cima la statua di San Michele che sconfigge il drago, e tutto intorno le case delle corporazioni, dei birrai, dei fornai, dei barcaioli, ognuna con il suo nome e i suoi simboli dorati. Misura circa 68 metri per 110.',
        en: 'The Grand-Place began as a market in the twelfth century. Between the fifteenth and seventeenth centuries it took on its monumental look: the Gothic Town Hall, with its 96-metre tower topped by a statue of St Michael defeating the dragon, and all around the guild houses of the brewers, bakers, boatmen and more, each with its own name and gilded symbols. It measures roughly 68 by 110 metres.',
      },
      {
        it: 'Nell’agosto del 1695, durante la guerra tra la Francia di Luigi XIV e la Lega di Augusta, l’esercito francese bombardò Bruxelles per tre giorni: migliaia di edifici furono distrutti, e della piazza restarono in piedi soprattutto il Municipio e poche facciate. Le corporazioni ricostruirono le loro case in pochissimi anni, ancora più ricche di prima, in stile barocco. Nel 1998 la Grand-Place è stata dichiarata Patrimonio dell’Umanità dall’UNESCO.',
        en: 'In August 1695, during the war between Louis XIV’s France and the League of Augsburg, the French army bombarded Brussels for three days: thousands of buildings were destroyed, and of the square mainly the Town Hall and a few façades were left standing. The guilds rebuilt their houses within a very few years, even richer than before, in Baroque style. In 1998 the Grand-Place was declared a UNESCO World Heritage Site.',
      },
    ],
    keyDates: [
      { year: 'XII sec.', text: { it: 'Nasce il mercato', en: 'The market begins' } },
      { year: '1455', text: { it: 'Completato il Municipio con la torre', en: 'The Town Hall and tower are completed' } },
      { year: '1695', text: { it: 'Il bombardamento francese', en: 'The French bombardment' } },
      { year: '1998', text: { it: 'Patrimonio UNESCO', en: 'UNESCO World Heritage' } },
    ],
    didYouKnow: {
      it: 'Lo scrittore Victor Hugo, esiliato dalla Francia, abitò nel 1852 in una casa affacciata sulla piazza. E ogni due anni, ad agosto, la Grand-Place si copre con un enorme tappeto di fiori.',
      en: 'The writer Victor Hugo, exiled from France, lived in 1852 in a house overlooking the square. And every two years, in August, the Grand-Place is covered with a huge carpet of flowers.',
    },
    mun: {
      it: 'Bombardare un centro storico è oggi vietato dal diritto internazionale: la Convenzione dell’Aia del 1954 protegge i beni culturali durante i conflitti armati. Quali monumenti sono a rischio nelle guerre di oggi, e cosa può fare l’Europa per proteggerli?',
      en: 'Bombing a historic centre is now forbidden by international law: the 1954 Hague Convention protects cultural property in armed conflict. Which monuments are at risk in today’s wars, and what can Europe do to protect them?',
    },
    onSite: {
      it: 'Mettiti al centro della piazza e gira lentamente su te stesso: cerca San Michele in cima alla torre del Municipio e, sulle case delle corporazioni, una barca, una carriola e un cigno.',
      en: 'Stand in the middle of the square and turn slowly: look for St Michael at the top of the Town Hall tower and, on the guild houses, a boat, a wheelbarrow and a swan.',
    },
    quiz: [
      {
        q: { it: 'Che cosa accadde alla Grand-Place nel 1695?', en: 'What happened to the Grand-Place in 1695?' },
        options: [{ it: 'Un terremoto', en: 'An earthquake' }, { it: 'Un bombardamento francese', en: 'A French bombardment' }, { it: 'Un’alluvione della Senne', en: 'A flood of the Senne' }],
        answer: 1,
        why: { it: 'Durante la guerra tra la Francia e la Lega di Augusta.', en: 'During the war between France and the League of Augsburg.' },
      },
      {
        q: { it: 'Chi ricostruì le case intorno alla piazza?', en: 'Who rebuilt the houses around the square?' },
        options: [{ it: 'Le corporazioni dei mestieri', en: 'The trade guilds' }, { it: 'Il re di Francia', en: 'The King of France' }, { it: 'L’UNESCO', en: 'UNESCO' }],
        answer: 0,
        why: { it: 'In pochi anni, in stile barocco.', en: 'Within a few years, in Baroque style.' },
      },
      {
        q: { it: 'Quale statua c’è in cima alla torre del Municipio?', en: 'Which statue stands on top of the Town Hall tower?' },
        options: [{ it: 'Il Manneken Pis', en: 'The Manneken Pis' }, { it: 'Re Leopoldo I', en: 'King Leopold I' }, { it: 'San Michele', en: 'St Michael' }],
        answer: 2,
        why: { it: 'È il patrono di Bruxelles, raffigurato mentre sconfigge il drago.', en: 'He is Brussels’ patron saint, shown defeating the dragon.' },
      },
    ],
  },
  {
    id: 'manneken-pis',
    emoji: '⛲',
    borough: { it: 'Centro · rue de l’Étuve', en: 'Centre · Rue de l’Étuve' },
    title: { it: 'Manneken Pis', en: 'Manneken Pis' },
    hook: {
      it: 'Perché tutti fotografano una statuetta alta appena 61 centimetri?',
      en: 'Why does everyone photograph a statue just 61 centimetres tall?',
    },
    youtubeId: '',
    deepDive: [
      {
        it: 'Il Manneken Pis, “l’omino che fa pipì”, è una fontana di bronzo realizzata nel 1619 dallo scultore Jérôme Duquesnoy il Vecchio, al posto di una statuetta più antica. Per la sua fama è stato rubato e danneggiato più volte: per questo dal 1965 all’angolo della strada c’è una copia, mentre l’originale è custodito al Museo della Città, nella Maison du Roi sulla Grand-Place.',
        en: 'The Manneken Pis, “the little peeing man”, is a bronze fountain made in 1619 by the sculptor Jérôme Duquesnoy the Elder, replacing an older figure. Because of its fame it has been stolen and damaged several times: so since 1965 a copy has stood on the street corner, while the original is kept in the Brussels City Museum, in the Maison du Roi on the Grand-Place.',
      },
      {
        it: 'Sulla sua origine circolano molte leggende: un bambino che spegne la miccia di una bomba facendo pipì, un piccolo principe che fa pipì sulle truppe nemiche… Nessuna è provata, ma tutte raccontano lo spirito di Bruxelles: ironico, ribelle e un po’ irriverente. Il Manneken Pis ha un guardaroba di oltre mille costumi, molti regalati da Paesi, città e associazioni di tutto il mondo, e viene vestito secondo un calendario ufficiale.',
        en: 'Many legends circulate about its origin: a boy putting out the fuse of a bomb by peeing on it, a little prince peeing on enemy troops… None is proven, but all of them capture the spirit of Brussels: ironic, rebellious and a little irreverent. The Manneken Pis has a wardrobe of over a thousand costumes, many donated by countries, cities and associations from around the world, and he is dressed according to an official calendar.',
      },
    ],
    keyDates: [
      { year: '1619', text: { it: 'La statua di Jérôme Duquesnoy', en: 'Jérôme Duquesnoy’s statue' } },
      { year: '1965', text: { it: 'All’angolo arriva la copia; l’originale va al museo', en: 'A copy goes on the corner; the original goes to the museum' } },
      { year: '1987', text: { it: 'Arriva una “sorellina”: Jeanneke Pis', en: 'A “little sister” arrives: Jeanneke Pis' } },
    ],
    didYouKnow: {
      it: 'Il Manneken Pis ha una “famiglia”: la sorellina Jeanneke Pis, in un vicolo vicino alla rue des Bouchers, e perfino un cane, lo Zinneke Pis.',
      en: 'The Manneken Pis has a “family”: his little sister Jeanneke Pis, in an alley near Rue des Bouchers, and even a dog, Zinneke Pis.',
    },
    mun: {
      it: 'Regalare un costume al Manneken Pis è un piccolo gesto di diplomazia culturale: Paesi e comunità lo usano per farsi conoscere e festeggiare le loro ricorrenze. Che costume regaleresti per rappresentare il tuo Paese nella simulazione?',
      en: 'Giving the Manneken Pis a costume is a small act of cultural diplomacy: countries and communities use it to make themselves known and celebrate their anniversaries. What costume would you give to represent your country in the simulation?',
    },
    onSite: {
      it: 'Guarda se oggi è vestito: il calendario dei costumi è affisso vicino alla fontana. Poi, a pochi passi, sulla stessa strada, cerca un murale di Tintin.',
      en: 'See whether he is dressed today: the costume calendar is posted near the fountain. Then, a few steps away on the same street, look for a Tintin mural.',
    },
    quiz: [
      {
        q: { it: 'Quanto è alto il Manneken Pis?', en: 'How tall is the Manneken Pis?' },
        options: [{ it: 'Circa 61 cm', en: 'About 61 cm' }, { it: 'Circa 1,5 m', en: 'About 1.5 m' }, { it: 'Circa 3 m', en: 'About 3 m' }],
        answer: 0,
        why: { it: 'Una statuetta piccolissima, ma famosissima.', en: 'A tiny statue, but a very famous one.' },
      },
      {
        q: { it: 'Dove si trova la statua originale del 1619?', en: 'Where is the original 1619 statue?' },
        options: [{ it: 'All’angolo di rue de l’Étuve', en: 'On the corner of Rue de l’Étuve' }, { it: 'Al Museo della Città, sulla Grand-Place', en: 'In the City Museum, on the Grand-Place' }, { it: 'Al Parlamento Europeo', en: 'At the European Parliament' }],
        answer: 1,
        why: { it: 'All’angolo, dal 1965, c’è una copia.', en: 'Since 1965 there has been a copy on the corner.' },
      },
      {
        q: { it: 'Quanti costumi possiede il Manneken Pis?', en: 'How many costumes does the Manneken Pis own?' },
        options: [{ it: 'Una decina', en: 'About ten' }, { it: 'Un centinaio', en: 'About a hundred' }, { it: 'Più di mille', en: 'Over a thousand' }],
        answer: 2,
        why: { it: 'Molti sono regali di Paesi di tutto il mondo.', en: 'Many are gifts from countries all over the world.' },
      },
    ],
  },
  {
    id: 'murales',
    emoji: '💬',
    borough: { it: 'Tutto il centro', en: 'All over the centre' },
    title: { it: 'Il percorso dei fumetti', en: 'The Comic Book Route' },
    hook: {
      it: 'A Bruxelles puoi camminare dentro un fumetto senza entrare in un museo.',
      en: 'In Brussels you can walk inside a comic without setting foot in a museum.',
    },
    youtubeId: '',
    deepDive: [
      {
        it: 'Il Belgio è una delle patrie del fumetto europeo, la “nona arte”. A Bruxelles è nato Hergé, il papà di Tintin, il giornalista con il ciuffo che dal 1929 gira il mondo con il cagnolino Milù. Sempre in Belgio sono nati i Puffi di Peyo, Lucky Luke, Spirou e Gaston Lagaffe. Le avventure di Tintin sono state tradotte in decine e decine di lingue.',
        en: 'Belgium is one of the homelands of European comics, the “ninth art”. Brussels was the birthplace of Hergé, the creator of Tintin, the quiffed reporter who has travelled the world with his little dog Snowy since 1929. Belgium also gave birth to Peyo’s Smurfs, Lucky Luke, Spirou and Gaston Lagaffe. Tintin’s adventures have been translated into dozens and dozens of languages.',
      },
      {
        it: 'Dai primi anni Novanta la città ha trasformato le facciate cieche dei palazzi in grandi pagine di fumetto: oggi sono più di 60 i murales del “Parcours BD”, il percorso dei fumetti, sparsi tra il centro e i quartieri vicini. Alcuni sono così ben inseriti negli edifici che i personaggi sembrano uscire dai muri, scendere le scale o affacciarsi alle finestre. C’è anche un museo dedicato, il Centro belga del fumetto, in un magnifico palazzo Art Nouveau progettato da Victor Horta.',
        en: 'Since the early 1990s the city has turned the blank side walls of buildings into giant comic pages: today there are more than 60 murals on the “Parcours BD”, the Comic Book Route, spread across the centre and nearby neighbourhoods. Some fit the buildings so well that the characters seem to step out of the walls, climb stairs or lean out of windows. There is also a dedicated museum, the Belgian Comic Strip Center, in a magnificent Art Nouveau building designed by Victor Horta.',
      },
    ],
    keyDates: [
      { year: '1907', text: { it: 'Nasce a Bruxelles Hergé', en: 'Hergé is born in Brussels' } },
      { year: '1929', text: { it: 'Prima avventura di Tintin', en: 'Tintin’s first adventure' } },
      { year: '1958', text: { it: 'Prima apparizione dei Puffi', en: 'The Smurfs first appear' } },
      { year: 'anni ’90', text: { it: 'Iniziano i murales del percorso dei fumetti', en: 'The Comic Book Route murals begin' } },
    ],
    didYouKnow: {
      it: '“Hergé” non è un vero nome: l’autore si chiamava Georges Remi, e Hergé è la pronuncia francese delle sue iniziali al contrario, R.G.',
      en: '“Hergé” isn’t a real name: the author was called Georges Remi, and Hergé is the French pronunciation of his initials reversed, R.G.',
    },
    mun: {
      it: 'Fumetti, cinema e musica sono “soft power”: il potere di un Paese di farsi conoscere e apprezzare senza forza né denaro. L’UE sostiene la cultura con il programma Europa Creativa. Quale personaggio rappresenta meglio il tuo Paese nel mondo?',
      en: 'Comics, cinema and music are “soft power”: a country’s ability to make itself known and liked without force or money. The EU supports culture through the Creative Europe programme. Which character best represents your country around the world?',
    },
    onSite: {
      it: 'Mentre cammini nel centro, alza lo sguardo sulle facciate laterali dei palazzi: chi del tuo gruppo trova più personaggi entro la fine della giornata?',
      en: 'As you walk around the centre, look up at the side walls of the buildings: who in your group can spot the most characters by the end of the day?',
    },
    quiz: [
      {
        q: { it: 'Quale personaggio è nato dalla matita di Hergé?', en: 'Which character did Hergé create?' },
        options: [{ it: 'Asterix', en: 'Asterix' }, { it: 'Tintin', en: 'Tintin' }, { it: 'Topolino', en: 'Mickey Mouse' }],
        answer: 1,
        why: { it: 'Con il suo cagnolino Milù, dal 1929.', en: 'With his little dog Snowy, since 1929.' },
      },
      {
        q: { it: 'Quanti murales a fumetti ci sono più o meno a Bruxelles?', en: 'Roughly how many comic murals are there in Brussels?' },
        options: [{ it: 'Una decina', en: 'About ten' }, { it: 'Più di 60', en: 'More than 60' }, { it: 'Più di 1.000', en: 'More than 1,000' }],
        answer: 1,
        why: { it: 'E il percorso continua a crescere.', en: 'And the route keeps growing.' },
      },
      {
        q: { it: 'Quali famosi personaggi blu sono nati in Belgio?', en: 'Which famous blue characters were born in Belgium?' },
        options: [{ it: 'I Puffi', en: 'The Smurfs' }, { it: 'I Minions', en: 'The Minions' }, { it: 'Gli Avatar', en: 'The Avatars' }],
        answer: 0,
        why: { it: 'Creati da Peyo, apparsi per la prima volta nel 1958.', en: 'Created by Peyo, first appearing in 1958.' },
      },
    ],
  },
  {
    id: 'patatine',
    emoji: '🍟',
    borough: { it: 'Tutto il Belgio', en: 'All of Belgium' },
    title: { it: 'Le patatine fritte', en: 'Belgian fries' },
    hook: {
      it: 'Le patatine fritte sono francesi? Il Belgio ha qualcosa da dire.',
      en: 'Are French fries really French? Belgium has something to say about that.',
    },
    youtubeId: '',
    deepDive: [
      {
        it: 'I belgi sostengono che le patatine fritte siano nate da loro, nelle regioni francofone del Paese, e che il nome inglese “French fries” sia un equivoco: secondo una spiegazione molto diffusa, durante la Prima guerra mondiale i soldati americani le assaggiarono dai soldati belgi che parlavano francese, e le chiamarono “francesi”. Anche la Francia ne rivendica l’invenzione, e gli storici non hanno una risposta definitiva.',
        en: 'Belgians claim that fries were born in their country, in its French-speaking regions, and that the English name “French fries” is a misunderstanding: according to a popular explanation, during the First World War American soldiers tasted them from French-speaking Belgian soldiers and called them “French”. France also claims the invention, and historians have no final answer.',
      },
      {
        it: 'Il segreto belga è la doppia frittura: una prima volta a temperatura più bassa per cuocerle dentro, poi una seconda, più calda, per renderle croccanti fuori. Si comprano nelle “friterie” o “frietkot”, chioschi che sono un pezzo di cultura popolare: nel 2014 la Comunità fiamminga ha riconosciuto la cultura del frietkot come patrimonio culturale immateriale. E si mangiano con salse di ogni tipo, dalla classica maionese all’andalouse.',
        en: 'The Belgian secret is double frying: once at a lower temperature to cook them inside, then a second time, hotter, to make them crisp outside. They are sold in “friteries” or “frietkot”, kiosks that are part of popular culture: in 2014 the Flemish Community recognised frietkot culture as intangible cultural heritage. And they are eaten with every kind of sauce, from classic mayonnaise to andalouse.',
      },
    ],
    keyDates: [
      { year: '1914–18', text: { it: 'Secondo la tradizione nasce il nome “French fries”', en: 'According to tradition, the name “French fries” is born' } },
      { year: '2014', text: { it: 'La cultura del frietkot diventa patrimonio immateriale fiammingo', en: 'Frietkot culture becomes Flemish intangible heritage' } },
    ],
    didYouKnow: {
      it: 'A Bruges c’è un museo dedicato alle patatine fritte, e si trova in un palazzo del Trecento costruito dai mercanti genovesi: lo vedrete durante la visita guidata!',
      en: 'Bruges has a museum devoted to fries, housed in a fourteenth-century building put up by Genoese merchants: you will see it on the guided tour!',
    },
    mun: {
      it: 'Chi “possiede” un cibo? L’Unione Europea protegge i nomi di prodotti legati a un territorio con i marchi DOP e IGP, come il Parmigiano Reggiano o lo Champagne. Le patatine belghe meriterebbero un marchio? Pensa a come lo difenderesti in Parlamento.',
      en: 'Who “owns” a food? The European Union protects the names of products tied to a place with the PDO and PGI labels, like Parmigiano Reggiano or Champagne. Do Belgian fries deserve a label? Think about how you would argue for it in Parliament.',
    },
    onSite: {
      it: 'Prova una porzione in una friterie e scegli una salsa che non conosci. Riesci a sentire la doppia frittura?',
      en: 'Try a portion at a friterie and pick a sauce you’ve never tried. Can you taste the double frying?',
    },
    quiz: [
      {
        q: { it: 'Qual è il segreto delle patatine belghe?', en: 'What’s the secret of Belgian fries?' },
        options: [{ it: 'Sono cotte al forno', en: 'They’re baked' }, { it: 'Sono fritte due volte', en: 'They’re fried twice' }, { it: 'Sono fritte nel burro', en: 'They’re fried in butter' }],
        answer: 1,
        why: { it: 'Morbide dentro, croccanti fuori.', en: 'Soft inside, crisp outside.' },
      },
      {
        q: { it: 'Come si chiamano i chioschi delle patatine in Belgio?', en: 'What are fry kiosks called in Belgium?' },
        options: [{ it: 'Friterie o frietkot', en: 'Friterie or frietkot' }, { it: 'Brasserie', en: 'Brasserie' }, { it: 'Boulangerie', en: 'Boulangerie' }],
        answer: 0,
        why: { it: 'La cultura del frietkot è patrimonio immateriale fiammingo dal 2014.', en: 'Frietkot culture has been Flemish intangible heritage since 2014.' },
      },
      {
        q: { it: 'Da dove verrebbe, secondo i belgi, il nome “French fries”?', en: 'According to Belgians, where does the name “French fries” come from?' },
        options: [{ it: 'Da un re francese', en: 'From a French king' }, { it: 'Da soldati americani che sentirono parlare francese i soldati belgi', en: 'From American soldiers who heard Belgian soldiers speaking French' }, { it: 'Da un ristorante di Parigi', en: 'From a Paris restaurant' }],
        answer: 1,
        why: { it: 'Durante la Prima guerra mondiale, secondo la spiegazione più diffusa.', en: 'During the First World War, according to the most popular explanation.' },
      },
    ],
  },
  {
    id: 'bruges',
    emoji: '🦢',
    borough: { it: 'Bruges · gita in giornata', en: 'Bruges · day trip' },
    title: { it: 'Bruges e i suoi cigni', en: 'Bruges and its swans' },
    hook: {
      it: 'A Bruges ci sono tantissimi cigni. Ma sapete perché?',
      en: 'There are lots of swans in Bruges. But do you know why?',
    },
    youtubeId: '',
    deepDive: [
      {
        it: 'Bruges, nelle Fiandre a nord-ovest di Bruxelles, è una delle città medievali meglio conservate d’Europa: il suo centro storico è Patrimonio dell’Umanità UNESCO dal 2000. È chiamata la “Venezia del Nord” per i canali, che nel Medioevo erano il cuore del commercio: qui arrivavano merci da tutta Europa, e mercanti italiani, tedeschi e inglesi vivevano e lavoravano insieme.',
        en: 'Bruges, in Flanders north-west of Brussels, is one of the best-preserved medieval cities in Europe: its historic centre has been a UNESCO World Heritage Site since 2000. It is called the “Venice of the North” because of its canals, which in the Middle Ages were the heart of trade: goods arrived from all over Europe, and Italian, German and English merchants lived and worked side by side.',
      },
      {
        it: 'La leggenda dei cigni risale al 1488. I cittadini di Bruges si ribellarono a Massimiliano d’Asburgo e lo tennero prigioniero; il suo consigliere Pieter Lanchals fu giustiziato. Il cognome Lanchals ricorda “lange hals”, collo lungo, e nel suo stemma c’era un cigno. Si racconta che Massimiliano, tornato al potere, abbia condannato gli abitanti di Bruges a mantenere per sempre dei cigni sui canali. La storia vera è discussa, ma i cigni sono rimasti, e la città se ne prende cura ancora oggi.',
        en: 'The swan legend goes back to 1488. The citizens of Bruges rebelled against Maximilian of Habsburg and held him prisoner; his adviser Pieter Lanchals was executed. The name Lanchals recalls “lange hals”, long neck, and his coat of arms featured a swan. The story goes that Maximilian, back in power, condemned the people of Bruges to keep swans on their canals forever. The true history is debated, but the swans have stayed, and the city still looks after them today.',
      },
    ],
    keyDates: [
      { year: '1302', text: { it: 'Mattutino di Bruges e battaglia degli Speroni d’oro', en: 'Bruges Matins and Battle of the Golden Spurs' } },
      { year: '1488', text: { it: 'Rivolta contro Massimiliano: la leggenda dei cigni', en: 'Revolt against Maximilian: the swan legend' } },
      { year: '2000', text: { it: 'Il centro storico diventa Patrimonio UNESCO', en: 'The old town becomes UNESCO World Heritage' } },
    ],
    didYouKnow: {
      it: 'A Bruges si trova il Collegio d’Europa, fondato nel 1949, dove studiano molti futuri funzionari e diplomatici dell’Unione Europea. Lo vedrete lungo il Dijver, durante la visita guidata.',
      en: 'Bruges is home to the College of Europe, founded in 1949, where many future EU officials and diplomats study. You will see it on the Dijver during the guided tour.',
    },
    mun: {
      it: 'Nel Medioevo Bruges era un mercato internazionale con regole comuni per mercanti di tanti Paesi: un piccolo antenato del mercato unico europeo. Quali vantaggi porta oggi poter commerciare e viaggiare liberamente tra 27 Paesi?',
      en: 'In the Middle Ages Bruges was an international market with common rules for merchants from many countries: a tiny ancestor of the European single market. What benefits does trading and travelling freely between 27 countries bring today?',
    },
    onSite: {
      it: 'Apri la visita guidata di Bruges nell’app: la prima tappa, il Lago dell’Amore, è proprio il posto migliore per vedere i cigni.',
      en: 'Open the Bruges guided tour in the app: the first stop, the Lake of Love, is the best place to see the swans.',
    },
    quiz: [
      {
        q: { it: 'Perché Bruges è chiamata la “Venezia del Nord”?', en: 'Why is Bruges called the “Venice of the North”?' },
        options: [{ it: 'Per i suoi canali', en: 'Because of its canals' }, { it: 'Per il Carnevale', en: 'Because of its Carnival' }, { it: 'Perché fu fondata dai veneziani', en: 'Because it was founded by Venetians' }],
        answer: 0,
        why: { it: 'Nel Medioevo erano le strade del commercio.', en: 'In the Middle Ages they were the roads of trade.' },
      },
      {
        q: { it: 'Che cosa significa più o meno il cognome Lanchals?', en: 'Roughly what does the surname Lanchals mean?' },
        options: [{ it: 'Mano forte', en: 'Strong hand' }, { it: 'Collo lungo', en: 'Long neck' }, { it: 'Acqua dolce', en: 'Fresh water' }],
        answer: 1,
        why: { it: 'Come il collo di un cigno, l’animale del suo stemma.', en: 'Like a swan’s neck, the animal on his coat of arms.' },
      },
      {
        q: { it: 'Contro chi si ribellò Bruges nel 1488?', en: 'Who did Bruges rebel against in 1488?' },
        options: [{ it: 'Napoleone', en: 'Napoleon' }, { it: 'Carlo V', en: 'Charles V' }, { it: 'Massimiliano d’Asburgo', en: 'Maximilian of Habsburg' }],
        answer: 2,
        why: { it: 'Lo tennero prigioniero per alcune settimane in una casa sul Markt.', en: 'They held him prisoner for a few weeks in a house on the Markt.' },
      },
    ],
  },
  {
    id: 'gand',
    emoji: '🎨',
    borough: { it: 'Gand · gita in giornata', en: 'Ghent · day trip' },
    title: { it: 'Gand e la via dei graffiti', en: 'Ghent and Graffiti Street' },
    hook: {
      it: 'Una strada in una città medievale dove disegnare graffiti è permesso.',
      en: 'A street in a medieval city where painting graffiti is allowed.',
    },
    youtubeId: '',
    deepDive: [
      {
        it: 'Gand si trova tra Bruxelles e la costa del Mare del Nord. Nata attorno a due abbazie nel VII secolo, nel Medioevo divenne una delle città più grandi e ricche d’Europa grazie alla lavorazione della lana e al commercio dei tessuti. Qui nacque nel 1500 l’imperatore Carlo V, e nel suo Municipio fu firmata nel 1576 la Pacificazione di Gand, un patto tra le province dei Paesi Bassi. Oggi è una vivace città universitaria.',
        en: 'Ghent lies between Brussels and the North Sea coast. It grew up around two abbeys in the seventh century and in the Middle Ages became one of Europe’s biggest and richest cities thanks to wool and the cloth trade. Emperor Charles V was born here in 1500, and in its Town Hall the Pacification of Ghent, a pact between the provinces of the Low Countries, was signed in 1576. Today it is a lively university city.',
      },
      {
        it: 'Dal 1995 il comune tollera i graffiti nel Werregarenstraatje, un vicolo del centro conosciuto come “Graffiti Street”: chiunque può dipingere sui muri. L’idea è concentrare la street art in un luogo dove è permessa, invece che sulle facciate storiche. Il vicolo cambia continuamente: un murale può comparire oggi e scomparire dopo pochi giorni, coperto da una nuova opera.',
        en: 'Since 1995 the city has tolerated graffiti in the Werregarenstraatje, a lane in the centre known as “Graffiti Street”: anyone can paint on the walls. The idea is to concentrate street art in a place where it is allowed, rather than on the historic façades. The lane changes all the time: a mural can appear today and disappear a few days later, covered by a new work.',
      },
    ],
    keyDates: [
      { year: 'VII sec.', text: { it: 'Nascono le abbazie attorno a cui cresce Gand', en: 'The abbeys around which Ghent grows are founded' } },
      { year: '1500', text: { it: 'Nasce a Gand Carlo V', en: 'Charles V is born in Ghent' } },
      { year: '1576', text: { it: 'Pacificazione di Gand', en: 'Pacification of Ghent' } },
      { year: '1995', text: { it: 'Nasce la via dei graffiti', en: 'Graffiti Street is born' } },
    ],
    didYouKnow: {
      it: 'Gli abitanti di Gand sono soprannominati “Stroppendragers”, portatori di cappio: un ricordo della punizione che Carlo V inflisse alla città nel 1540. Oggi è un simbolo di orgoglio.',
      en: 'Ghent’s people are nicknamed “Stroppendragers”, noose bearers: a reminder of the punishment Charles V inflicted on the city in 1540. Today it is a badge of pride.',
    },
    mun: {
      it: 'Gand ha scelto di non vietare i graffiti, ma di dar loro uno spazio con regole. Vietare o regolamentare? È una domanda che i parlamenti si pongono spesso, dai graffiti all’intelligenza artificiale. Tu cosa sceglieresti, e perché?',
      en: 'Ghent chose not to ban graffiti but to give it a space with rules. Ban or regulate? Parliaments ask this question often, from graffiti to artificial intelligence. What would you choose, and why?',
    },
    onSite: {
      it: 'È l’ultima tappa della visita guidata di Gand. Entra nel vicolo e cerca il disegno più strano: fotografalo, perché tra qualche giorno potrebbe non esserci più!',
      en: 'It’s the last stop of the Ghent guided tour. Walk into the lane and find the strangest picture: take a photo, because in a few days it might be gone!',
    },
    quiz: [
      {
        q: { it: 'Come si chiama la via dei graffiti di Gand?', en: 'What is Ghent’s graffiti street called?' },
        options: [{ it: 'Graslei', en: 'Graslei' }, { it: 'Werregarenstraatje', en: 'Werregarenstraatje' }, { it: 'Vrijdagmarkt', en: 'Vrijdagmarkt' }],
        answer: 1,
        why: { it: 'Ma tutti la chiamano Graffiti Street.', en: 'But everyone calls it Graffiti Street.' },
      },
      {
        q: { it: 'Grazie a che cosa Gand divenne ricchissima nel Medioevo?', en: 'What made Ghent so rich in the Middle Ages?' },
        options: [{ it: 'Il commercio dei tessuti', en: 'The cloth trade' }, { it: 'Le miniere d’oro', en: 'Gold mines' }, { it: 'Il turismo', en: 'Tourism' }],
        answer: 0,
        why: { it: 'La lana arrivava soprattutto dall’Inghilterra.', en: 'The wool came mostly from England.' },
      },
      {
        q: { it: 'Quale imperatore nacque a Gand nel 1500?', en: 'Which emperor was born in Ghent in 1500?' },
        options: [{ it: 'Napoleone', en: 'Napoleon' }, { it: 'Carlo Magno', en: 'Charlemagne' }, { it: 'Carlo V', en: 'Charles V' }],
        answer: 2,
        why: { it: 'Fu battezzato nella cattedrale di San Bavone.', en: 'He was baptised in St Bavo’s Cathedral.' },
      },
    ],
  },
]
