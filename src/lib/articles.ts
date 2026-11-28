export type ContentBlock =
  | string
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[] }
  | {
      type: 'cta';
      before: string;
      links: { href: string; label: string }[];
      after?: string;
    };

export interface Article {
  slug: string;
  date: string;
  publishedAt: string;
  updatedAt?: string;
  readTime: string;
  title: string;
  excerpt: string;
  tags: string[];
  content: ContentBlock[];
}

const articles: Article[] = [
  {
    slug: 'senso-di-colpa-quando-pesa',
    date: '28 novembre 2026',
    publishedAt: '2026-11-28T00:00:00.000Z',
    readTime: '7 min',
    title: 'Senso di colpa: quando pesa anche senza aver sbagliato',
    excerpt:
      'Il senso di colpa può essere una bussola etica o un peso cronico. Come riconoscerne i segnali, cosa lo mantiene e quando un confronto psicologico può aiutare a distinguere responsabilità e autocondanna.',
    tags: ['Benessere emotivo', 'Senso di colpa'],
    content: [
      'C\'è un senso di colpa che arriva dopo un torto reale: si è ferito qualcuno, si è mancato a una promessa, si è agito in modo incoerente con i propri valori. Fa male, ma ha una funzione: invita a riparare, a scusarsi, a cambiare. E c\'è un senso di colpa diverso, più silenzioso e più insistente: arriva anche quando non si è "fatto niente di male". Pesare di essere di troppo, di non fare abbastanza, di deludere solo esistendo con i propri bisogni.',
      'Questo secondo tipo non è un dettaglio caratteriale. Può occupare giornate intere, guidare scelte, spegnere desideri prima ancora di nominarli. Si lavora di più, si dice sì più spesso, si evita di chiedere — e la colpa resta comunque, come un debito che non si salda mai.',
      { type: 'h2', text: 'Colpa utile e colpa che consuma' },
      'La colpa utile è proporzionata: c\'è un fatto, una responsabilità riconoscibile, uno spazio per riparare. Dopo la riparazione, tende a diminuire. La colpa che consuma è spesso vaga, ripetitiva, poco legata a un episodio chiaro. Si sente di essere "sbagliati" più che di aver sbagliato qualcosa di specifico. Oppure si sente colpa per emozioni legittime: rabbia, stanchezza, bisogno di spazio, desiderio di una vita diversa.',
      'In alcune storie la colpa si attiva quando si sta meglio degli altri, quando si riesce a riposare, quando si riceve qualcosa senza "averlo meritato". In altre compare ogni volta che si pensa a sé: come se prendersi cura di sé stessi fosse già un tradimento verso qualcuno.',
      { type: 'h2', text: 'I segnali da osservare' },
      'Alcuni segnali utili, senza ridursi a un\'etichetta:',
      {
        type: 'list',
        items: [
          'scusarsi di continuo, anche per cose minime o per esigenze normali',
          'difficoltà a godersi riposo, successi o momenti belli senza "pagare" dopo',
          'pensieri del tipo "sto facendo del male solo a esistere / a dire no"',
          'assunzione automatica di responsabilità per l\'umore altrui',
          'sensazione di debito permanente verso famiglia, partner o lavoro',
          'evitare di chiedere aiuto per non "pesare"',
        ],
      },
      'Un episodio isolato non dice molto. Contano frequenza e conseguenze: quanto la colpa limita scelte, relazioni, sonno, o quanto spinge a restare in situazioni che fanno male per non sentirsi "cattivi".',
      { type: 'h2', text: 'Cosa mantiene il senso di colpa' },
      'Spesso il senso di colpa cronico non nasce dal presente: nasce da apprendimenti. Ambienti in cui i bisogni dei figli contavano meno di quelli degli adulti; famiglie dove l\'errore veniva vissuto come fallimento morale; relazioni in cui l\'amore sembrava condizionato all\'essere sempre disponibili. In questi contesti la colpa diventa un modo per restare legati: se mi sento in debito, resto vicino; se mi sento responsabile di tutto, riduco il rischio di abbandono o di conflitto.',
      'C\'è anche una colpa che protegge dalla rabbia. Se mi sento in colpa, non devo confrontarmi con ciò che mi ha ferito. Funziona nel breve: meno scontro. Nel lungo periodo, però, lascia un carico interno e relazioni sbilanciate, dove i propri limiti sembrano sempre "egoismo".',
      {
        type: 'cta',
        before:
          'Se il senso di colpa sta diventando un tema ricorrente, può aiutare un',
        links: [
          { href: '/terapia', label: 'percorso di terapia individuale' },
          { href: '/contatti', label: 'primo colloquio senza impegno' },
        ],
      },
      { type: 'h2', text: 'Cosa può aiutare, in concreto' },
      'Un primo passo è distinguere tra responsabilità e autocondanna. Responsabilità risponde a domande precise: cosa è successo, cosa dipende da me, cosa posso riparare. Autocondanna parla di valore: "sono sbagliato/a", "non merito", "sto rovinando tutto". Nominare questa differenza riduce già un pezzo di nebbia.',
      'Può aiutare anche osservare i trigger: dire no, riposare, ricevere un favore, andare bene mentre qualcun altro sta male. Non per eliminare subito la colpa, ma per riconoscerla come segnale antico e non necessariamente come prova di un torto attuale. A volte basta un limite piccolo e tempestivo — senza giustificazioni lunghe — per sperimentare che la relazione regge anche senza autopunirsi.',
      'Se la colpa si intreccia a perfezionismo, bassa autostima o difficoltà a porre confini, i consigli pratici da soli bastano poco. Serve capire a cosa serve quella colpa nella storia personale, e costruire un\'esperienza diversa di potersi stare vicino senza dover "pagare" continuamente.',
      { type: 'h2', text: 'Quando può servire un percorso psicologico' },
      'Un confronto può essere utile quando il senso di colpa regola le giornate, quando scusarsi è diventato un riflesso, quando riposo e desideri generano panico o vergogna, o quando si resta in relazioni e ruoli che consumano per non sentirsi cattivi. A volte dietro c\'è una storia di responsabilità precoci; altre volte un legame in cui i bisogni altrui hanno occupato troppo spazio.',
      'L\'obiettivo non è diventare persone senza coscienza. È poter distinguere una colpa che ripara da una colpa che sola consuma — e poter scegliere con più chiarezza, senza partire già in debito.',
      'Se vivi tra Credaro, Sarnico o il basso Lago d\'Iseo e riconosci che il senso di colpa sta costando troppo, un primo colloquio in presenza a Credaro può aiutarti a capire da dove ripartire, senza giudizi.',
    ],
  },
  {
    slug: 'solitudine-sentirsi-soli',
    date: '5 novembre 2026',
    publishedAt: '2026-11-05T00:00:00.000Z',
    readTime: '7 min',
    title: 'Solitudine: quando sentirsi soli non passa stando con gli altri',
    excerpt:
      'Si può essere circondati e sentirsi comunque isolati. Come riconoscere la solitudine emotiva, cosa la mantiene e quando un confronto psicologico può aiutare a ritrovare vicinanza.',
    tags: ['Benessere emotivo', 'Relazioni'],
    content: [
      'C\'è una solitudine evidente: vivere da soli, avere pochi contatti, passare le sere senza sentire nessuno. E c\'è una solitudine più silenziosa: si è in famiglia, al lavoro, in una relazione, eppure resta la sensazione di non essere davvero raggiunti. Si parla, si ride, si organizzano impegni — ma dentro resta uno spazio vuoto difficile da nominare.',
      'La solitudine non è solo "mancanza di gente". È spesso mancanza di riconoscimento: la sensazione di non poter mostrare ciò che si prova senza dover spiegare troppo, o di non trovare qualcuno disposto a stare lì senza risolvere subito. Per questo può durare anche quando l\'agenda è piena.',
      { type: 'h2', text: 'Solitudine sociale e solitudine emotiva' },
      'La solitudine sociale riguarda i contatti: pochi amici, poco tempo condiviso, reti che si assottigliano dopo un trasferimento, una separazione, un cambio di lavoro. La solitudine emotiva riguarda la qualità del legame: si può avere molte persone intorno e sentirsi comunque invisibili, o non potersi mostrare senza paura di deludere, disturbare o essere giudicati.',
      'Le due forme a volte si intrecciano. Chi si sente emotivamente solo può ritirarsi, e il ritiro riduce ulteriormente i contatti. Chi ha pochi contatti può iniziare a pensare di non essere "interessante" o "degno" di vicinanza. In entrambi i casi il rischio è trasformare una fase difficile in una storia su di sé: "sono fatto/a così", "non riesco a stare con gli altri".',
      { type: 'h2', text: 'I segnali da osservare' },
      'Alcuni segnali utili, senza ridursi a un\'etichetta:',
      {
        type: 'list',
        items: [
          'sensazione di non poter parlare davvero di ciò che si prova',
          'stanchezza dopo le interazioni, come se si fosse "recitato" un ruolo',
          'scorrere ore sui social cercando vicinanza, poi sentirsi ancora più vuoti',
          'difficoltà a chiedere aiuto o compagnia per paura di pesare',
          'pensiero frequente di essere "di troppo" o non abbastanza interessanti',
          'invidia o dolore davanti a relazioni altrui che sembrano più facili',
        ],
      },
      'Un periodo di solitudine dopo un lutto, una separazione o un trasferimento può essere una risposta umana. Diventa più pesante quando dura a lungo, limita la vita quotidiana o si accompagna a senso di vuoto, insonnia, autocritica costante.',
      { type: 'h2', text: 'Cosa mantiene la solitudine' },
      'A volte la solitudine nasce da circostanze reali: lavoro che consuma tempo, distanza geografica, fine di un gruppo di amici. Altre volte è tenuta viva da meccanismi interni: aspettarsi di dover essere sempre "a posto" per meritare vicinanza; scegliere relazioni poco reciproche; evitare il rischio di mostrarsi vulnerabili; o restare in ambienti dove non c\'è spazio per i propri bisogni.',
      'C\'è anche una solitudine che protegge. Dopo delusioni, tradimenti o giudizi ripetuti, tenersi a distanza può sembrare più sicuro. Funziona nel breve: meno rischio. Nel lungo periodo, però, conferma l\'idea che nessuno possa davvero stare vicino — e la solitudine si solidifica.',
      {
        type: 'cta',
        before:
          'Se la solitudine sta diventando un tema ricorrente, può aiutare un',
        links: [
          { href: '/terapia', label: 'percorso di terapia individuale' },
          { href: '/contatti', label: 'primo colloquio senza impegno' },
        ],
      },
      { type: 'h2', text: 'Cosa può aiutare, in concreto' },
      'Un primo passo è distinguere tra "voglio stare da solo/a" e "mi sto isolando perché non so come avvicinarmi". Il riposo scelto ricarica; l\'isolamento difensivo spesso lascia più pesantezza. Può aiutare nominare a qualcuno di fiducia un pezzo piccolo di ciò che si vive, senza dover raccontare tutto. La vicinanza raramente nasce da grandi confessioni: nasce da piccoli gesti ripetuti di presenza.',
      'Utile anche osservare dove si cerca sollievo: se solo online, se solo nel lavoro, se solo nella relazione di coppia. Nessun canale da solo regge tutto il bisogno di essere visti. Allargare un po\' — una passeggiata con una persona, un interesse condiviso, un contatto ripreso senza pretese — può riaprire possibilità senza forzare "a socializzare di più".',
      'Se la solitudine è legata a vergogna, bassa autostima o paura del giudizio, i consigli pratici da soli bastano poco. Serve capire cosa rende la vicinanza così rischiosa, e costruire un\'esperienza diversa di essere ascoltati senza dover "meritare" il posto.',
      { type: 'h2', text: 'Quando può servire un percorso psicologico' },
      'Un confronto può essere utile quando la solitudine dura da mesi, quando si è circondati ma ci si sente invisibili, quando chiedere vicinanza genera panico o colpa, o quando dietro ci sono perdite non elaborate, relazioni poco reciproche, ansia sociale o un\'autocritica che dice "non valgo la presenza degli altri".',
      'La terapia non sostituisce le relazioni della vita reale. Può però diventare uno spazio in cui sperimentare di essere ascoltati senza giudizio, e da lì riprendere fiducia verso fuori. L\'obiettivo non è "non stare mai soli": è non restare soli con ciò che pesa.',
      'Se vivi tra Credaro, Sarnico o il basso Lago d\'Iseo e riconosci che la solitudine sta costando troppo, un primo colloquio in presenza a Credaro può aiutarti a capire da dove ripartire, senza pressione e senza giudizi.',
    ],
  },
  {
    slug: 'rabbia-quando-esplode-o-si-trattiene',
    date: '17 ottobre 2026',
    publishedAt: '2026-10-17T00:00:00.000Z',
    readTime: '7 min',
    title: 'Rabbia: quando esplode, quando si trattiene e quando chiedere aiuto',
    excerpt:
      'La rabbia può uscire a raffiche o restare sotto pelle per settimane. Come riconoscerne i segnali, cosa protegge davvero e quando un confronto psicologico può aiutare a gestirla senza distruggere relazioni.',
    tags: ['Benessere emotivo', 'Rabbia'],
    content: [
      'A volte arriva come un lampo: voce alta, parole taglienti, una porta che sbatte. Altre volte non si vede quasi: si stringono i denti, si sorride per dovere, si accumula tensione fino a sentirsi stanchi senza un motivo chiaro. In entrambi i casi la rabbia c\'è. Cambia solo il modo in cui viene gestita — o evitata.',
      'La rabbia non è un errore di carattere. È un\'emozione di confine: segnala che qualcosa di importante sembra violato — rispetto, tempo, giustizia, bisogno di spazio. Il problema non è provarla. Il problema nasce quando diventa l\'unica lingua disponibile, oppure quando viene repressa così a lungo da trasformarsi in rancore, ansia o stanchezza cronica.',
      { type: 'h2', text: 'Due volti della stessa emozione' },
      'Esiste una rabbia che esplode: litigi improvvisi, reazioni sproporzionate, senso di perdita di controllo. E esiste una rabbia che si trattiene: silenzi lunghi, ironia tagliente, difficoltà a dire "mi ha ferito", corpo contratto. Spesso sono due strategie diverse per la stessa sensazione di non essere ascoltati o rispettati.',
      'Chi esplode di solito teme di non essere preso sul serio se resta calmo. Chi trattiene teme di rovinare la relazione, di sembrare "troppo", di riprodurre scene di rabbia viste da bambino. In entrambi i casi manca uno spazio intermedio: poter dire che si è arrabbiati senza distruggere e senza sparire.',
      { type: 'h2', text: 'I segnali da osservare' },
      'Alcuni segnali utili, senza etichettarsi troppo in fretta:',
      {
        type: 'list',
        items: [
          'scoppi frequenti su dettagli piccoli, seguiti da rimorso',
          'difficoltà a nominare la rabbia: si parla di "stress" o "stanchezza" ma non di ciò che ha ferito',
          'corpo in allerta: mascella tesa, stomaco chiuso, sonno agitato',
          'pensieri ripetitivi su un torto subito, anche ore dopo',
          'tendenza a far finta di niente e poi esplodere tardi, su un altro tema',
          'paura del proprio carattere, o paura della rabbia altrui',
        ],
      },
      'Un episodio isolato non dice molto. Contano frequenza, intensità e conseguenze: relazioni che si irrigidiscono, senso di colpa costante, o la sensazione di non potersi difendere senza "andare troppo oltre".',
      { type: 'h2', text: 'Cosa protegge davvero la rabbia' },
      'Sotto la rabbia c\'è spesso altro: umiliazione, paura di non contare, senso di ingiustizia, stanchezza di essere sempre disponibili. Esplodere può dare un sollievo breve e l\'illusione di riprendersi potere. Trattenere può dare l\'illusione di mantenere la pace. Nel tempo, però, entrambe le strategie lasciano un prezzo: distanza, incomprensioni, o un\'autocritica che dice "sono sbagliato/a a sentire questo".',
      'In alcune storie la rabbia è legata a confini deboli: si accumula perché si è detto sì troppo spesso. In altre è legata a esperienze in cui non era sicuro esprimere disaccordo. Capire cosa sta proteggendo — e da cosa — è già un passo diverso dal solo "controllarsi".',
      {
        type: 'cta',
        before:
          'Se la rabbia sta diventando un tema ricorrente, può aiutare un',
        links: [
          { href: '/terapia', label: 'percorso di terapia individuale' },
          { href: '/contatti', label: 'primo colloquio senza impegno' },
        ],
      },
      { type: 'h2', text: 'Cosa può aiutare, in concreto' },
      'Un primo passo è riconoscere la rabbia prima che esploda o si solidifichi: notare i segnali fisici, dare un nome a ciò che è successo ("mi sono sentito/a sminuito/a"), e distinguere tra il bisogno legittimo e il modo in cui lo si esprime. Può aiutare rallentare la risposta — anche solo qualche minuto — senza trasformare il silenzio in punizione.',
      'Nella comunicazione conta la chiarezza: "quando succede X, mi sento Y e avrei bisogno di Z" è diverso da un attacco globale alla persona. Allo stesso modo, trattenere tutto e poi far finta di niente non protegge la relazione: lascia all\'altro un vuoto e a sé un carico. Imparare a mettere un limite piccolo e tempestivo riduce la necessità di esplodere dopo.',
      'Se la rabbia arriva a ondate molto intense, può essere utile anche lavorare sul corpo: respiro, movimento, pause reali. Non per "eliminare" l\'emozione, ma per non lasciarle solo la strada dell\'esplosione o del congelamento.',
      { type: 'h2', text: 'Quando può servire un percorso psicologico' },
      'Un confronto può essere utile quando la rabbia regola le giornate, quando i litigi si ripetono sugli stessi punti, quando si ha paura di sé stessi, o quando si trattiene tutto e poi ci si ammala di tensione, insonnia o senso di vuoto. A volte serve capire come la rabbia si è imparata in famiglia; altre volte serve allenare un modo nuovo di difendersi senza distruggere.',
      'L\'obiettivo non è diventare persone che non si arrabbiano mai. È poter sentire la rabbia, usarla come informazione e scegliere una risposta più chiara — verso gli altri e verso sé.',
      'Se vivi tra Credaro, Sarnico o il basso Lago d\'Iseo e riconosci che la rabbia sta costando troppo in termini di relazioni o di benessere, un primo colloquio in presenza a Credaro può aiutarti a capire da dove ripartire, senza giudizi.',
    ],
  },
  {
    slug: 'gelosia-nelle-relazioni',
    date: '30 settembre 2026',
    publishedAt: '2026-09-30T00:00:00.000Z',
    readTime: '7 min',
    title: 'Gelosia nelle relazioni: quando diventa un problema',
    excerpt:
      'Un pizzico di gelosia può essere umano. Quando però diventa controllo e allontana, conviene capire cosa sta proteggendo — e quando un confronto psicologico può aiutare.',
    tags: ['Relazioni', 'Coppia'],
    content: [
      'Succede a molti: un messaggio a cui l\'altro risponde tardi, un\'uscita tra amici, un\'occhiata che sembra durare un secondo di troppo. Arriva una stretta al petto, un pensiero insistente, a volte la voglia di controllare. Poi, a volte, passa. Altre volte no: la gelosia resta, si ripete, e inizia a occupare spazio nella relazione e nella giornata.',
      'La gelosia non è, di per sé, un difetto morale. È spesso un segnale: qualcosa di importante sembra a rischio — il legame, il posto che si ha nella vita dell\'altro, l\'immagine di sé. Il punto non è "eliminarla", ma capire quando resta un movimento umano e quando diventa un meccanismo che fa soffrire entrambi.',
      { type: 'h2', text: 'Gelosia umana e gelosia che consuma' },
      'In una forma leggera, la gelosia può dire "mi importi". In una forma più intensa può diventare sospetto, controllo, litigi ripetuti, ripensamenti notturni. La differenza non sta solo nell\'intensità emotiva, ma nelle conseguenze: quanto limita la libertà dell\'altro, quanto toglie sonno e lucidità, quanto rende la relazione un campo di verifica continua invece di uno spazio di fiducia.',
      'Non tutte le gelosie nascono "dal nulla". A volte arrivano dopo un tradimento, un\'ambiguità reale, o messaggi poco chiari. Altre volte scattano anche quando fuori non c\'è un motivo evidente: lì conta di più la storia personale — paura di abbandono, bassa autostima, esperienze in cui l\'amore sembrava precario.',
      { type: 'h2', text: 'I segnali da osservare' },
      'Alcuni segnali utili, senza ridursi a un\'etichetta:',
      {
        type: 'list',
        items: [
          'bisogno frequente di controllare telefono, social o spostamenti',
          'ripensare a lungo a dettagli piccoli, cercando prove',
          'confronti o litigi che partono da sospetti e non da fatti chiari',
          'difficoltà a stare bene quando l\'altro ha spazi propri',
          'senso di panico o vuoto all\'idea di essere sostituiti',
          'comportamenti di controllo che, dopo, lasciano colpa o vergogna',
        ],
      },
      'Un segnale isolato non fa una diagnosi. Contano frequenza, intensità e quanto la dinamica impoverisce il rapporto: meno dialogo, più controllo; meno vicinanza, più tensione.',
      { type: 'h2', text: 'Cosa protegge davvero la gelosia' },
      'Spesso la gelosia non parla solo dell\'altro: parla di sé. Può proteggere dalla paura di non bastare, dal ricordo di essere stati traditi o messi da parte, dalla difficoltà a tollerare l\'incertezza. Controllare dà l\'illusione di ridurre il rischio. Nel breve periodo può calmare. Nel lungo periodo di solito alimenta distanza: l\'altro si sente sorvegliato, chi è geloso si sente mai abbastanza rassicurato.',
      'In alcune storie la gelosia si intreccia con la dipendenza affettiva o con un\'autostima fragile: se il valore di sé sembra dipendere dallo sguardo del partner, ogni apertura verso il mondo esterno viene letta come minaccia. In altre storie è la relazione stessa a essere ambigua — e allora il lavoro non è solo "gestire la gelosia", ma chiarire cosa sta succedendo tra due persone.',
      {
        type: 'cta',
        before:
          'Se la gelosia sta diventando un nodo ricorrente, può aiutare un',
        links: [
          { href: '/terapia', label: 'percorso individuale o di coppia' },
          { href: '/contatti', label: 'primo colloquio senza impegno' },
        ],
      },
      { type: 'h2', text: 'Cosa può aiutare, in concreto' },
      'Un primo passo è nominare cosa si prova senza trasformarlo subito in accusa: "mi sento in ansia" è diverso da "stai nascondendo qualcosa". Può aiutare anche osservare i trigger — orari, social, silenzi — e distinguere tra un dubbio basato su fatti e un pensiero che cerca conferme. Ridurre i controlli automatici, anche di poco, crea spazio per capire se la rassicurazione arriva davvero o se serve sempre di più.',
      'Nella coppia conta la chiarezza: limiti condivisi sui confini della relazione, risposte oneste, meno ambiguità. Non significa rinunciare alla privacy o vivere sotto esame. Significa poter parlare di fiducia senza trasformare ogni conversazione in un processo.',
      { type: 'h2', text: 'Quando può servire un percorso psicologico' },
      'Un confronto può essere utile quando la gelosia regola le giornate, quando il controllo diventa abitudine, quando i litigi si ripetono sugli stessi punti, o quando dietro c\'è una paura di abbandono difficile da contenere da soli. A volte serve un lavoro individuale; altre volte, se entrambi sono disponibili, un percorso di coppia aiuta a capire il circolo a due.',
      'L\'obiettivo non è "non essere mai gelosi". È poter stare in relazione con più fiducia e meno sorveglianza — verso l\'altro e verso sé stessi.',
      'Se vivi tra Credaro, Sarnico o il basso Lago d\'Iseo e riconosci che la gelosia sta costando troppo, un primo colloquio in presenza a Credaro può aiutarti a capire da dove ripartire, senza giudizi.',
    ],
  },
  {
    slug: 'confini-personali-dire-di-no',
    date: '14 settembre 2026',
    publishedAt: '2026-09-14T00:00:00.000Z',
    readTime: '7 min',
    title: 'Confini personali: dire di no senza sentirsi in colpa',
    excerpt:
      'Accettare tutto per non deludere, poi restare esausti: come riconoscere confini deboli, perché il senso di colpa li sabota e quando un confronto psicologico può aiutare a ripristinarli.',
    tags: ['Relazioni', 'Autostima'],
    content: [
      'C\'è un momento, in molte storie, in cui ci si accorge di aver detto sì troppo spesso. Sì a un favore che non si poteva sostenere, sì a una richiesta di lavoro fuori orario, sì a una conversazione che si sarebbe voluta chiudere. Si dice sì per tenere buono il clima, per non sembrare egoisti, per evitare un silenzio scomodo. Poi resta una stanchezza difficile da spiegare: non è solo fatica, è la sensazione di aver lasciato entrare troppe cose senza un filtro.',
      'I confini personali non sono muri. Sono il modo in cui si protegge ciò che conta — tempo, energia, relazioni, rispetto di sé — senza chiudere le porte agli altri. Quando mancano, o quando esistono solo a parole, si finisce per funzionare in automatico: disponibili, adattabili, spesso apprezzati… e sempre più lontani da sé.',
      { type: 'h2', text: 'Cosa sono davvero i confini' },
      'Un confine è una linea chiara tra ciò che si può offrire e ciò che non si può, o non si vuole, sostenere. Può riguardare il tempo ("stasera non posso"), le emozioni ("non posso contenere questa rabbia al posto tuo"), il corpo, il denaro, o il modo in cui si viene trattati. Non è un rifiuto della relazione: è una condizione perché la relazione resti sostenibile.',
      'Chi ha confini fragili spesso non li "sceglie" consapevolmente. Impara, nel tempo, che dire no costa: delusione altrui, senso di colpa, paura di perdere affetto o opportunità. Così il sì diventa la strategia più sicura — almeno nel breve periodo.',
      { type: 'h2', text: 'I segnali di confini troppo porosi' },
      'Alcuni segnali utili da osservare, senza giudicarsi:',
      {
        type: 'list',
        items: [
          'difficoltà a dire no anche quando si è già al limite',
          'senso di colpa intenso dopo aver messo un limite, come se si fosse "cattivi"',
          'rabbia trattenuta che esplode tardi, su dettagli piccoli',
          'agenda piena di impegni altrui e poco spazio per sé',
          'tendenza a giustificarsi troppo quando si rifiuta qualcosa',
          'sensazione di essere sempre "disponibili" e mai abbastanza riposati',
        ],
      },
      'Questi segnali, da soli, non indicano un problema clinico. Contano quando diventano la regola e lasciano poco spazio a riposo, scelte personali o relazioni equilibrate.',
      { type: 'h2', text: 'Perché il senso di colpa sabota i limiti' },
      'Il senso di colpa è spesso il guardiano dei confini deboli. Appare appena si prova a dire no: "Sto deludendo", "Sono egoista", "Se mi importasse davvero, lo farei". Così il limite viene ritirato prima ancora di essere messo. La relazione sembra salva, ma il prezzo lo paga chi ha rinunciato.',
      'In molti casi questa dinamica ha radici antiche: ambienti in cui bisognava essere "bravi", utili, poco esigenti; o relazioni in cui il proprio bisogno veniva letto come un peso. Il corpo impara che stare al sicuro significa adattarsi. Da adulti, però, quel meccanismo continua a funzionare anche quando non serve più.',
      {
        type: 'cta',
        before:
          'Se mettere limiti ti lascia sempre in colpa, può aiutare capire come funziona un',
        links: [
          { href: '/terapia', label: 'percorso di terapia individuale' },
          { href: '/contatti', label: 'primo colloquio senza impegno' },
        ],
      },
      { type: 'h2', text: 'Cosa può aiutare, in concreto' },
      'Alcuni passi semplici possono rendere i confini più praticabili, senza trasformarli in una nuova "performance". Può aiutare partire da un no piccolo e chiaro, invece di grandi dichiarazioni; dare una risposta breve senza troppe giustificazioni; e distinguere tra deludere qualcuno e fargli del male. Deludere fa parte delle relazioni adulte: non ogni disagio altrui è una prova di fallimento.',
      'Utile anche osservare dove il sì nasce dalla paura e dove nasce da una scelta reale. Non tutti i sì sono un problema. Lo sono quelli detti per evitare conflitto, rifiuto o senso di colpa, quando dentro c\'è già un no. Rallentare prima di rispondere — anche solo "ti faccio sapere" — crea lo spazio per scegliere, non solo reagire.',
      'Se si è in famiglia o in coppia, i confini si costruiscono anche nei dettagli: orari di riposo, tono delle discussioni, spazio per interessi personali. Metterli in parole riduce litigi nati dalla rabbia accumulata e rende più chiaro cosa si sta chiedendo all\'altro.',
      { type: 'h2', text: 'Quando può servire un percorso psicologico' },
      'Un confronto psicologico può essere utile quando dire no genera panico o colpa intensa; quando si resta in relazioni o ambienti che consumano energie senza margine di negoziazione; o quando i confini deboli si intrecciano con bassa autostima, dipendenza affettiva o burnout. L\'obiettivo non è diventare "duri" o distanti, ma poter stare vicino agli altri senza sparire.',
      'A volte il lavoro sui confini rivela qualcosa di più stabile: la paura di non essere amati se si delude, il bisogno di essere indispensabili, o la difficoltà a tollerare il disagio altrui. In questi casi non basta "imparare a dire no": serve capire cosa rende il no così pericoloso.',
      'Se vivi tra Credaro, Sarnico o il basso Lago d\'Iseo e senti che i tuoi sì ti stanno costando troppo, un primo colloquio in presenza a Credaro può aiutarti a capire da dove ripartire, senza pressione e senza giudizi.',
    ],
  },
  {
    slug: 'rientro-settembre-dopo-vacanze',
    date: '1 settembre 2026',
    publishedAt: '2026-09-01T00:00:00.000Z',
    readTime: '6 min',
    title: 'Rientro a settembre: ripartire dopo le vacanze senza forzarsi',
    excerpt:
      'Dopo le ferie arriva settembre: lavoro, scuola, ritmi e aspettative. Come affrontare il rientro con più leggerezza, riconoscere la fatica del ricominciare e capire quando un confronto può aiutare.',
    tags: ['Benessere emotivo', 'Stress'],
    content: [
      'Le vacanze finiscono. Si richiude la valigia, si riaccende la sveglia, tornano mail, riunioni, compiti e impegni. Per molte persone settembre non è solo un cambio di mese: è un passaggio di stagione interiore. Anche quando le ferie sono andate bene, il rientro può arrivare con pesantezza, irritabilità o la sensazione di non essere ancora "pronti".',
      'Non è un segno di ingratitudine e non significa che le vacanze siano state inutili. Il corpo e la mente hanno bisogno di tempo per passare da un ritmo all\'altro. Aspettarsi di ripartire al cento per cento dal primo giorno è spesso la prima fonte di stress del rientro.',
      { type: 'h2', text: 'Perché ricominciare pesa più di quanto sembra' },
      'In estate, anche se breve, la vita tende a rallentare: meno orari fissi, più luce, più spazio. A settembre tornano struttura, scadenze e confronti. Il contrasto può far sentire il carico quotidiano più intenso proprio perché, per qualche settimana, si era respirato un altro modo di stare.',
      'Si aggiunge spesso una pressione sociale sottile: "ora si riparte", "bisogna essere produttivi", "gli altri sono già in modalità lavoro". Così il rientro smette di essere un passaggio graduale e diventa una prova da superare. Se le ferie non sono riuscite a riposare davvero, o se la mente ha continuato a lavorare anche in vacanza, settembre può arrivare ancora più faticoso.',
      { type: 'h2', text: 'I segnali di un rientro che costa fatica' },
      'Nei primi giorni è normale sentirsi spaesati. Diventa utile osservare alcuni segnali quando si prolungano o diventano invasivi:',
      {
        type: 'list',
        items: [
          'stanchezza che non passa dopo le prime notti a casa',
          'irritabilità o demotivazione al pensiero della routine',
          'difficoltà a concentrarsi o sensazione di "essere ancora in vacanza nella testa"',
          'ansia da anticipazione la sera prima di riprendere lavoro o scuola',
          'confronto continuo con "come si dovrebbe ripartire"',
          'senso di vuoto o nostalgia delle ferie che toglie spazio al presente',
        ],
      },
      'Questi segnali, da soli, non indicano un problema clinico. Contano quando rendono i primi giorni di settembre un peso costante e lasciano poco spazio a un rientro sostenibile.',
      { type: 'h2', text: 'Cosa può aiutare, in concreto' },
      'Alcuni passi semplici possono rendere il passaggio più leggero, senza trasformarlo in un nuovo progetto di "rientro perfetto". Può aiutare riprendere gradualmente orari e impegni, invece di riempire subito l\'agenda; tenere una o due abitudini buone delle ferie (una camminata, un ritmo di sonno più umano, un momento senza schermi); e abbassare le aspettative della prima settimana.',
      'Utile anche distinguere tra ripartire e recuperare tutto in un colpo solo. Non serve rispondere a ogni mail, organizzare ogni impegno familiare e "essere già al massimo" nei primi giorni. Lasciare margine riduce la sensazione di essere già in debito con se stessi.',
      'Se si è in famiglia, può aiutare nominare ad alta voce che il rientro costa fatica a tutti: adulti e ragazzi. Condividere questa fatica, senza drammatizzarla, rende settembre meno solitario e riduce litigi nati solo dalla tensione del passaggio.',
      {
        type: 'cta',
        before:
          'Se il rientro sta diventando un peso quotidiano, può aiutare capire come funziona un',
        links: [
          { href: '/terapia', label: 'percorso di terapia individuale' },
          { href: '/contatti', label: 'primo colloquio senza impegno' },
        ],
      },
      { type: 'h2', text: 'Quando può servire un percorso psicologico' },
      'Un confronto psicologico può essere utile quando la fatica del rientro non riguarda solo questi giorni, ma si ripete ogni anno; quando ansia, insonnia o demotivazione restano alte anche dopo le prime settimane; o quando settembre riaccende una stanchezza emotiva che le ferie non hanno sciolto. L\'obiettivo non è "diventare più produttivi", ma capire cosa rende il ricominciare così pesante e come riprendere ritmo con più rispetto per sé.',
      'A volte il rientro rivela qualcosa di più stabile: burnout, perfezionismo, difficoltà a staccare, o la paura di non farcela di fronte a ritmi che sembrano sempre troppo alti. In questi casi non è una sconfitta chiedere uno spazio per fermarsi e ripensare il modo in cui si riparte.',
      'Se vivi tra Credaro, Sarnico o il basso Lago d\'Iseo e senti che settembre arriva più come un muro che come un nuovo inizio, un primo colloquio in presenza a Credaro può aiutarti a capire da dove ripartire, senza pressione e senza giudizi.',
    ],
  },
  {
    slug: 'vacanze-mente-staccare',
    date: '11 agosto 2026',
    publishedAt: '2026-08-11T00:00:00.000Z',
    readTime: '6 min',
    title: 'Vacanze: quando il corpo è in ferie ma la mente no',
    excerpt:
      'Telefono face down, valigia fatta, eppure i pensieri restano al lavoro: come riconoscere la difficoltà a staccare in vacanza, cosa aiuta davvero a riposare e quando può essere utile un confronto psicologico.',
    tags: ['Benessere emotivo', 'Stress'],
    content: [
      'Arrivano le ferie. Si chiude il computer, si mettono i fuori ufficio, a volte si parte davvero. Eppure, dopo pochi giorni, molte persone notano qualcosa di strano: il corpo è in vacanza, ma la mente continua a lavorare. Controlli la mail "solo un attimo", ripassi una riunione sulla spiaggia, pensi già al rientro mentre dovresti riposare.',
      'Non è un capriccio e non è "incapacità di godersi la vita". È un segnale frequente: quando lo stress è stato alto per mesi, spegnere l\'interruttore non è automatico. La mente, abituata all\'allerta, resta in modalità sorveglianza anche quando finalmente potrebbe rallentare.',
      { type: 'h2', text: 'Perché staccare è più difficile di quanto sembra' },
      'Durante l\'anno il lavoro, le responsabilità familiari e gli impegni quotidiani tengono la mente occupata in modo continuo. In vacanza, quando gli stimoli esterni calano, emerge tutto ciò che è rimasto in sospeso: preoccupazioni, decisioni rimandate, tensioni non dette, la sensazione di "non aver fatto abbastanza".',
      'Si aggiunge spesso una pressione sottile: dover godersi le ferie. Se i giorni di riposo sono pochi, ogni giornata "sprecata" a ruminare o a sentirsi in colpa pesa di più. Così le vacanze smettono di essere uno spazio libero e diventano un compito da svolgere bene.',
      { type: 'h2', text: 'I segnali che la mente non è ancora in ferie' },
      'Alcuni segnali utili da osservare senza giudicarsi:',
      {
        type: 'list',
        items: [
          'controllare mail o chat di lavoro anche senza urgenze reali',
          'difficoltà a stare senza fare nulla: serve sempre un piano, un\'attività, un impegno',
          'pensieri ripetitivi sul rientro o su ciò che "resta da sistemare"',
          'irritabilità o tensione fisica nonostante il riposo',
          'sonno irregolare: si va a letto tardi o ci si sveglia con la mente già attiva',
          'senso di colpa se si riposa davvero, come se "stare fermi" fosse uno spreco',
        ],
      },
      'Questi segnali, presi da soli, non indicano un problema clinico. Contano quando diventano la regola delle ferie e lasciano poco spazio al recupero reale.',
      { type: 'h2', text: 'Cosa può aiutare, in concreto' },
      'Alcuni passi semplici possono rendere le vacanze più riposanti, senza trasformarle in un nuovo progetto di "self-care perfetto". Può aiutare scegliere una o due finestre fisse per messaggi e notizie, invece di controlli continui; lasciare spazi vuoti nella giornata senza riempirli subito; e dare tempo al corpo: nei primi giorni è normale non sentirsi subito "in modalità vacanza".',
      'Utile anche distinguere tra riposo e distrazione. Scrollare ore sui social o riempire ogni ora di attività può stancare quanto lavorare. Il riposo che ricarica ha spesso una qualità diversa: camminare senza fretta, stare in acqua, parlare senza agenda, o anche non fare nulla per un pezzo della giornata.',
      'Se si è in coppia o in famiglia, può aiutare chiarire aspettative: non tutti riposano allo stesso modo. Uno vuole silenzio, l\'altro movimento; uno vorrebbe staccare, l\'altro resta agganciato al telefono. Mettere in parole queste differenze riduce litigi inutili e rende le ferie più sostenibili.',
      {
        type: 'cta',
        before:
          'Se anche in vacanza la tensione resta alta, può aiutare capire come funziona un',
        links: [
          { href: '/terapia', label: 'percorso di terapia individuale' },
          { href: '/contatti', label: 'primo colloquio senza impegno' },
        ],
      },
      { type: 'h2', text: 'Quando può servire un percorso psicologico' },
      'Un confronto psicologico può essere utile quando la difficoltà a staccare non riguarda solo queste ferie, ma si ripete da anni; quando lo stress torna appena finisce il riposo; o quando ansia, insonnia e irritabilità restano presenti anche lontano dal lavoro. L\'obiettivo non è "imparare a fare vacanze perfette", ma capire cosa tiene la mente in allerta e come recuperare uno spazio di quiete più stabile nel tempo.',
      'A volte le ferie rivelano qualcosa di più profondo: stanchezza emotiva accumulata, burnout, perfezionismo, o la paura di rallentare perché "poi non si riparte più". In questi casi, le vacanze non bastano da sole — e non è una sconfitta riconoscerlo.',
      'Se vivi tra Credaro, Sarnico o il basso Lago d\'Iseo e senti che anche in ferie la mente non trova pace, un primo colloquio in presenza a Credaro può aiutarti a capire da dove ripartire, senza pressione e senza giudizi.',
    ],
  },
  {
    slug: 'separazione-fine-relazione',
    date: '23 luglio 2026',
    publishedAt: '2026-07-23T00:00:00.000Z',
    readTime: '8 min',
    title: 'Separazione: come affrontare la fine di una relazione',
    excerpt:
      'Fine di una storia, separazione o divorzio: come riconoscere i segnali di un distacco difficile da elaborare, cosa può aiutare nei primi mesi e quando può essere utile un percorso psicologico.',
    tags: ['Relazioni', 'Separazione'],
    content: [
      'La fine di una relazione non è solo la chiusura di un capitolo. È un cambiamento che tocca identità, abitudini, progetti condivisi e spesso anche il modo in cui ci si sente al sicuro. Che si tratti di una separazione concordata, di una rottura improvvisa o di un divorzio lungo e conflittuale, il passaggio può lasciare confusione, rabbia, vuoto o un senso di sospensione difficile da spiegare.',
      'Molte persone arrivano a questo punto dopo mesi di tentativi, silenzi o crisi ripetute. Altre lo subiscono senza averlo scelto. In entrambi i casi, il lavoro emotivo non finisce con la decisione: inizia lì.',
      { type: 'h2', text: 'Perché la separazione scuote così tanto' },
      'Una relazione, anche quando fa soffrire, organizza la vita quotidiana: orari, casa, amici, immagine di sé, idee sul futuro. Quando si interrompe, non si perde solo una persona: si perde una struttura. Per questo possono comparire ansia, insonnia, difficoltà a concentrarsi, calo di energia o la sensazione di non riconoscersi più.',
      'Non è un segno di debolezza. È una reazione umana a una perdita che tocca più livelli insieme: affettivo, pratico e identitario. Anche chi ha scelto di andarsene può vivere lutto, colpa o sollievo misto a paura.',
      { type: 'h2', text: 'I segnali che il distacco resta difficile' },
      'Nei primi mesi è normale stare male. Diventa utile osservare il disagio quando alcuni segnali si prolungano o intensificano:',
      {
        type: 'list',
        items: [
          'pensieri ripetitivi sulla relazione o sul "cosa sarebbe successo se"',
          'oscillazione continua tra rabbia, nostalgia e senso di fallimento',
          'difficoltà a stare da soli o, al contrario, ritiro dalle relazioni',
          'controllo frequente su ex partner, social o luoghi condivisi',
          'insonnia, irritabilità o calo di interesse per ciò che prima contava',
          'sensazione di non riuscire a riprendere decisioni semplici o progetti personali',
        ],
      },
      'Questi segnali non indicano automaticamente un problema clinico. Contano durata, intensità e quanto interferiscono con lavoro, sonno, genitorialità o relazioni significative.',
      { type: 'h2', text: 'Errori comuni dopo una rottura' },
      'Uno degli errori più frequenti è chiedersi troppo presto di "andare avanti". Spingere il dolore sotto il tappeto non lo elimina: lo sposta. Un altro rischio è cercare subito una nuova relazione solo per riempire il vuoto. Può dare sollievo temporaneo, ma spesso ripropone gli stessi nodi non elaborati.',
      'Succede anche di idealizzare l\'altro o, al contrario, di ridurlo a una versione solo negativa. Entrambe le letture semplificano una storia più complessa e rendono più difficile capire cosa è davvero successo — e cosa si vuole evitare in futuro.',
      {
        type: 'cta',
        before:
          'Se la separazione sta diventando un peso quotidiano, può aiutare capire come funziona un',
        links: [
          { href: '/terapia', label: 'percorso di terapia individuale' },
          { href: '/contatti', label: 'primo colloquio senza impegno' },
        ],
      },
      { type: 'h2', text: 'Cosa può aiutare nei primi mesi' },
      'Alcuni passi concreti possono rendere il passaggio più sostenibile: ricostruire piccole routine personali, limitare i contatti non necessari quando riaprono ferite, parlare con persone di fiducia senza trasformare ogni conversazione in un processo, e distinguere tra ricordare e rimanere bloccati nel passato.',
      'Se ci sono figli, conta anche proteggere uno spazio in cui il conflitto genitoriale non diventi il centro della loro vita. Non serve essere "perfetti": serve più chiarezza e meno carica emotiva riversata su di loro.',
      'Quando la relazione era segnata da dipendenza affettiva, paura dell\'abbandono o cicli di riavvicinamento e distanza, il distacco può essere ancora più intenso. In questi casi il lavoro non è solo "superare l\'ex", ma ricostruire un senso di sé più stabile.',
      { type: 'h2', text: 'Quando può servire un percorso psicologico' },
      'Un percorso psicologico può essere utile quando il dolore resta isolato e senza sfogo, quando la rabbia o la colpa diventano centrali, quando compare ansia persistente, o quando la separazione riattiva ferite più antiche. L\'obiettivo non è cancellare ciò che si è vissuto, ma integrarlo: capire cosa è finito, cosa si porta avanti e come riprendere direzione senza restare prigionieri della storia precedente.',
      'A volte aiuta anche distinguere se serve un lavoro individuale o, in fase ancora di crisi, uno spazio di coppia. Se la relazione non è ancora chiusa e il dialogo è ancora possibile, può essere utile valutare un supporto dedicato; se invece la rottura è già avvenuta, il lavoro individuale è spesso la strada più chiara.',
      'Se stai attraversando una separazione e vivi tra Credaro, Sarnico o il basso Lago d\'Iseo, un primo colloquio in presenza a Credaro può aiutarti a mettere ordine tra emozioni, decisioni pratiche e passi successivi.',
    ],
  },
  {
    slug: 'elaborazione-lutto-perdita',
    date: '7 luglio 2026',
    publishedAt: '2026-07-07T00:00:00.000Z',
    readTime: '7 min',
    title: 'Elaborazione del lutto: quando la perdita non trova spazio',
    excerpt:
      'Separazione, lutto per un caro o fine di un\'epoca: come riconoscere i segnali di un dolore non elaborato, cosa mantiene il sofferto e quando può essere utile un percorso psicologico.',
    tags: ['Benessere emotivo', 'Lutto'],
    content: [
      'Perdere qualcuno, una relazione, un lavoro o un progetto a cui si era legati non è solo un evento da superare. È un\'esperienza che scuote il modo in cui ci si sente al mondo. A volte il dolore è evidente e condiviso; altre volte resta più silenzioso, come una fatica che non trova parole ma condiziona sonno, energia e relazioni.',
      { type: 'h2', text: 'Cosa si intende per elaborazione del lutto' },
      'Elaborare un lutto non significa dimenticare o "andare avanti" in fretta. Significa trovare un modo per integrare la perdita nella propria storia, senza che il dolore occupi tutto lo spazio disponibile. Non esiste un tempo giusto: ognuno ha i propri ritmi, e il percorso raramente è lineare.',
      'Ci sono perdite riconosciute socialmente, come la morte di una persona cara, e altre meno visibili ma altrettanto reali: la fine di una relazione, un trasferimento, un licenziamento, un aborto, la malattia di un familiare, la perdita di un\'identità legata a un ruolo. Anche queste richiedono spazio e attenzione.',
      { type: 'h2', text: 'I segnali che il dolore resta bloccato' },
      'Quando il lutto non trova una forma di elaborazione, alcuni segnali tendono a ripetersi nel tempo:',
      {
        type: 'list',
        items: [
          'sensazione di vuoto o intorpidimento emotivo che non si attenua',
          'difficoltà a parlare della perdita o, al contrario, bisogno costante di riparlarne senza sollievo',
          'colpa persistente per ciò che si è fatto o non si è fatto',
          'irritabilità, isolamento o distacco dalle persone care',
          'difficoltà a riprendere attività quotidiane anche mesi dopo l\'evento',
          'sintomi fisici come stanchezza, insonnia, tensione muscolare o calo di appetito',
        ],
      },
      'Non ogni sofferenza prolungata indica un problema clinico: il dolore può durare a lungo. Diventa utile osservarlo quando interferisce in modo stabile con il funzionamento quotidiano e con la possibilità di ricostruire un minimo di equilibrio.',
      { type: 'h2', text: 'Le convinzioni che mantengono il blocco' },
      'Spesso ciò che ostacola l\'elaborazione non è solo il dolore in sé, ma le convinzioni che lo accompagnano. "Devo essere forte", "Non ho il diritto di soffrire così", "Se smetto di pensarci, perdo anche l\'ultimo legame". Queste frasi interiori spingono a reprimere emozioni o a vivere in un presente sospeso, come se la vita dovesse restare in pausa finché il dolore non scompare da solo.',
      'Un altro meccanismo frequente è l\'evitamento: non aprire certi armadi, non passare da luoghi legati alla perdita, non nominare ciò che è successo. Nel breve periodo protegge; nel lungo periodo, però, il ricordo resta intatto e spesso più doloroso.',
      { type: 'h2', text: 'Cosa può aiutare, in concreto' },
      'Alcuni passi utili possono essere concedersi il permesso di sentire senza giudizio, ritrovare piccole routine che diano struttura alla giornata, parlare con qualcuno di fiducia e distinguere tra ricordo e prigionia nel passato. Non si tratta di forzare la positività: si tratta di creare spazi in cui il dolore possa essere riconosciuto senza occupare ogni aspetto della vita.',
      'Quando la perdita è legata a eventi traumatici o improvvisi, il corpo può conservare un\'attivazione intensa che le parole da sole faticano a sciogliere. In questi casi, approcci che lavorano anche sulla memoria emotiva possono integrare il dialogo psicologico.',
      { type: 'h2', text: 'Quando può servire un percorso psicologico' },
      'Un percorso psicologico può essere utile quando il dolore resta isolato e senza sfogo, quando la colpa o la rabbia diventano centrali, quando compaiono segnali di depressione o ansia persistente, o quando la perdita ha scatenato un cambiamento profondo difficile da sostenere da soli. L\'obiettivo non è chiudere un capitolo in fretta, ma costruire un rapporto più tollerabile con ciò che è accaduto e ritrovare gradualmente senso e direzione.',
      'Se stai attraversando una perdita e ti riconosci in questi segnali, un primo colloquio può aiutarti a capire da dove partire e quale tipo di supporto è più adatto a ciò che stai vivendo. Se vivi tra Credaro, Sarnico o il basso Lago d\'Iseo, ricevo in presenza a Credaro, in uno studio comodo da raggiungere in pochi minuti.',
    ],
  },
  {
    slug: 'ansia-sociale-timidezza',
    date: '21 giugno 2026',
    publishedAt: '2026-06-21T00:00:00.000Z',
    readTime: '6 min',
    title: 'Ansia sociale: quando la timidezza limita la vita quotidiana',
    excerpt:
      'Rossore, paura di essere giudicati, evitamento di situazioni sociali: come riconoscere l\'ansia sociale, distinguerla dalla semplice timidezza e quando può essere utile un percorso psicologico.',
    tags: ['Ansia', 'Relazioni'],
    content: [
      'Essere timidi non è un problema. Molte persone si sentono un po\' a disagio in contesti nuovi, davanti a un gruppo o quando devono parlare di sé. L\'ansia sociale è diversa: non è solo imbarazzo passeggero, ma una paura persistente di essere osservati, giudicati o umiliati, che può condizionare lavoro, studio, relazioni e momenti quotidiani che per altri sembrano semplici.',
      { type: 'h2', text: 'Timidezza o ansia sociale: come capire la differenza' },
      'La timidezza diventa un disagio da osservare quando la paura delle situazioni sociali dura nel tempo, è sproporzionata rispetto al contesto e porta a evitare ciò che conta. Non si tratta solo di "non essere portati per la gente": spesso chi convive con ansia sociale desidera relazionarsi, ma il corpo e la mente reagiscono come se ci fosse un pericolo reale.',
      { type: 'h2', text: 'I segnali più comuni' },
      'Alcuni segnali che si ripetono con frequenza:',
      {
        type: 'list',
        items: [
          'paura intensa di parlare in pubblico, fare domande o esporre un\'opinione',
          'disagio marcato quando si è al centro dell\'attenzione, anche per poco tempo',
          'evitare feste, cene, riunioni o chiamate per timore di imbarazzo',
          'preoccupazione anticipatoria: si pensa alla situazione sociale giorni prima',
          'sintomi fisici come rossore, tremore, sudorazione, nodo alla gola o tachicardia',
          'dopo un incontro sociale, rivivere mentalmente ogni frase per paura di aver "detto qualcosa di sbagliato"',
        ],
      },
      { type: 'h2', text: 'Il circolo che mantiene il problema' },
      'L\'ansia sociale si alimenta spesso con l\'evitamento. Se una situazione fa paura, evitarla porta sollievo immediato. Nel breve periodo funziona; nel lungo periodo, però, la mente impara che quella situazione è davvero pericolosa e la paura si rafforza. Così si restringe sempre di più lo spazio di vita: meno opportunità, meno relazioni, meno fiducia in sé.',
      'Un altro meccanismo frequente è l\'attenzione ipervigile al giudizio altrui. Chi è in ansia sociale tende a leggere nei volti degli altri segnali di critica o rifiuto, anche quando non ci sono. Questo aumenta l\'imbarazzo e conferma la convinzione di non essere "all\'altezza".',
      { type: 'h2', text: 'Cosa può aiutare, in concreto' },
      'Alcuni passi utili possono essere preparare gradualmente situazioni temute invece di evitarle del tutto, osservare come il corpo reagisce senza fuggire subito, e imparare a distinguere tra il giudizio immaginato e quello reale. Non si tratta di "diventare estroversi": si tratta di recuperare libertà nelle relazioni e nelle situazioni che contano davvero.',
      'Quando l\'ansia è molto intensa, tecniche di respirazione o grounding possono aiutare nel momento, ma da sole raramente bastano se il problema è radicato e si ripete da tempo.',
      { type: 'h2', text: 'Quando può servire un percorso psicologico' },
      'Un percorso psicologico può essere utile quando l\'ansia sociale limita scuola, lavoro, amicizie o la vita di coppia, quando l\'evitamento diventa la strategia principale o quando il disagio è accompagnato da bassa autostima, insonnia o attacchi d\'ansia. L\'obiettivo non è cancellare la sensibilità, ma costruire un rapporto più stabile con gli altri e con sé stessi: imparare a stare in situazioni sociali senza sentirsi in costante allerta.',
      'Se ti riconosci in questi segnali e sei in zona Credaro, Sarnico o basso Lago d\'Iseo, un primo colloquio può aiutarti a capire quanto il disagio incide sulla tua vita e da dove partire per affrontarlo con gradualità.',
    ],
  },
  {
    slug: 'perfezionismo-ansia-da-prestazione',
    date: '2 giugno 2026',
    publishedAt: '2026-06-02T00:00:00.000Z',
    readTime: '7 min',
    title: 'Perfezionismo e ansia da prestazione: segnali e come uscire dal circolo',
    excerpt:
      'Quando "devo fare tutto bene" diventa una fonte di stress: come riconoscere perfezionismo e ansia da prestazione, quali errori mantengono il problema e quando può aiutare un percorso psicologico.',
    tags: ['Autostima', 'Perfezionismo'],
    content: [
      'Il perfezionismo, all\'inizio, può sembrare una qualità: attenzione ai dettagli, responsabilità, desiderio di fare bene. Il problema nasce quando il "fare bene" si trasforma in un "non posso sbagliare". In quel punto la prestazione smette di essere un obiettivo e diventa una prova continua del proprio valore.',
      { type: 'h2', text: 'Come riconoscere l\'ansia da prestazione' },
      'Un segnale tipico è l\'ansia anticipatoria: prima di una consegna, un esame, un colloquio o anche una conversazione importante, la mente inizia a correre. Si ripassano scenari, si controlla più volte, si rimanda finché non ci si sente "pronti". Spesso, però, la prontezza non arriva mai: l\'asticella si sposta sempre un po\' più in alto.',
      { type: 'h2', text: 'Come si manifesta il perfezionismo' },
      'Il perfezionismo non è solo "volere il massimo": è un modo di proteggersi dal giudizio, dall\'errore e dalla paura di deludere. Può manifestarsi in diversi modi:',
      {
        type: 'list',
        items: [
          'autocritica costante e difficoltà a delegare',
          'fatica a godersi i risultati ("potevo fare di più")',
          'paura di iniziare, per timore di non essere all\'altezza',
          'procrastinazione: rimandare diventa l\'unico modo per non misurarsi con un risultato che potrebbe sembrare insufficiente',
        ],
      },
      { type: 'h2', text: 'Il meccanismo che mantiene il circolo' },
      'Un altro meccanismo che mantiene il circolo è la selezione delle prove: si notano solo gli errori e si svaluta ciò che funziona. Anche quando il feedback esterno è positivo, la persona può pensare che sia "gentilezza" o "fortuna". Così la sicurezza non si stabilizza e l\'ansia si ripresenta alla prova successiva.',
      { type: 'h2', text: 'Cosa può aiutare, in concreto' },
      'Cosa può aiutare, in modo concreto? Ridurre i controlli ripetitivi, definire standard realistici (non perfetti), separare la prestazione dal valore personale e allenare la tolleranza dell\'errore. Non è un invito a "accontentarsi": è un modo per recuperare energia mentale e libertà, senza perdere efficacia.',
      { type: 'h2', text: 'Quando può servire un percorso psicologico' },
      'Un percorso psicologico può essere utile quando l\'ansia da prestazione condiziona lavoro, studio o relazioni, quando l\'autocritica è costante o quando la paura di sbagliare porta a evitare situazioni importanti. L\'obiettivo non è spegnere l\'ambizione, ma renderla sostenibile: costruire un rapporto più stabile con sé stessi, in cui il risultato non sia l\'unico criterio per sentirsi "abbastanza".',
      'Se ti riconosci in questi meccanismi e sei in zona Credaro, Sarnico o basso Lago d\'Iseo, un confronto può aiutarti a capire da dove partire e quali obiettivi rendere più sostenibili.',
    ],
  },
  {
    slug: 'insonnia-ansia-sonno',
    date: '15 maggio 2026',
    publishedAt: '2026-05-15T00:00:00.000Z',
    readTime: '6 min',
    title: 'Insonnia e ansia: perch\u00e9 la mente non si spegne la sera',
    excerpt:
      'Difficolt\u00e0 ad addormentarsi, risvegli notturni e mente in allerta: come riconoscere il legame tra insonnia e ansia e quando pu\u00f2 essere utile un supporto psicologico.',
    tags: ['Ansia', 'Sonno'],
    content: [
      'Capita spesso che la giornata finisca, il corpo sia stanco, ma la mente continui a correre. Ci si sdraia e iniziano pensieri, preoccupazioni, dialoghi interiori, controlli sull\'orario e sulla paura di non dormire abbastanza. Quando succede con frequenza, insonnia e ansia tendono ad alimentarsi a vicenda.',
      { type: 'h2', text: 'Il legame tra insonnia e ansia' },
      'L\'ansia non compare solo nei momenti di agitazione evidente. Pu\u00f2 restare attiva anche in modo pi\u00f9 silenzioso, sotto forma di tensione fisica, ipervigilanza, battito accelerato, respiro corto o pensieri ripetitivi. La sera, quando gli stimoli esterni diminuiscono, tutto questo pu\u00f2 diventare pi\u00f9 percepibile e trasformare il momento del sonno in un momento di allerta.',
      { type: 'h2', text: 'I segnali pi\u00f9 comuni' },
      'Quando insonnia e ansia si intrecciano, alcuni segnali tendono a ripetersi:',
      {
        type: 'list',
        items: [
          'difficolt\u00e0 ad addormentarsi',
          'risvegli notturni con la mente subito attiva',
          'sonno leggero e non ristoratore',
          'paura di andare a letto perch\u00e9 "tanto non dormir\u00f2"',
          'stanchezza al mattino e maggiore irritabilit\u00e0 durante il giorno',
        ],
      },
      'A volte si crea un circolo preciso: pi\u00f9 si teme di non dormire, pi\u00f9 aumenta la tensione, e pi\u00f9 il sonno si allontana.',
      { type: 'h2', text: 'Da dove pu\u00f2 nascere' },
      'Non sempre il problema nasce da una sola causa. Periodi di stress, cambiamenti importanti, preoccupazioni lavorative, crisi relazionali o una fase di ansia pi\u00f9 generale possono riflettersi sul sonno. In altri casi l\'insonnia diventa essa stessa il problema principale, perch\u00e9 la persona comincia a organizzare la giornata in funzione della notte successiva.',
      { type: 'h2', text: 'Primi passi utili' },
      'Alcuni passi utili possono essere ridurre la stimolazione mentale nelle ore serali, evitare di usare il letto come luogo di lavoro o di allarme, osservare se ci sono abitudini che mantengono l\'attivazione e non cercare di "forzarsi" a dormire. Ma quando il sonno \u00e8 compromesso da settimane e l\'ansia prende sempre pi\u00f9 spazio, non conviene aspettare che passi da solo.',
      { type: 'h2', text: 'Quando chiedere aiuto' },
      'Un percorso psicologico pu\u00f2 aiutare a capire cosa mantiene l\'insonnia, distinguere tra stress temporaneo e ansia pi\u00f9 strutturata, e costruire strategie concrete per regolare l\'attivazione emotiva. Dormire meglio non significa solo riposare: significa recuperare lucidit\u00e0, energia e una sensazione pi\u00f9 stabile di sicurezza interna.',
      'Se l\'insonnia e l\'ansia condizionano le tue giornate e vivi tra Credaro, Sarnico o il basso Lago d\'Iseo, un primo colloquio in presenza pu\u00f2 aiutarti a capire cosa mantiene il circolo e da dove iniziare.',
    ],
  },
  {
    slug: 'burnout-lavoro-italia',
    date: '24 aprile 2026',
    publishedAt: '2026-04-24T00:00:00.000Z',
    readTime: '6 min',
    title: 'Burnout sul lavoro: cos\'\u00e8, segnali e quando intervenire',
    excerpt:
      'Dalla fatica cronica al distacco: come riconoscere il burnout lavorativo in Italia oggi e cosa pu\u00f2 fare la psicologia prima che la situazione si consolidi.',
    tags: ['Stress', 'Lavoro'],
    content: [
      'Negli ultimi anni, in Italia come altrove, si parla sempre pi\u00f9 spesso di burnout lavorativo. Non \u00e8 una moda da ufficio: \u00e8 un esaurimento prolungato in cui energia, motivazione e senso di competenza calano insieme, spesso dopo periodi di carico elevato, incertezza organizzativa o difficolt\u00e0 a recuperare davvero durante il tempo libero.',
      { type: 'h2', text: 'Come si sviluppa il burnout' },
      'Il burnout non coincide con un periodo stressante che si risolve in un weekend. Tende a installarsi nel tempo: all\'inizio si d\u00e0 tutto, ci si sente indispensabili, si accettano ritmi sostenibili solo a breve. Poi compaiono irritabilit\u00e0, insonnia o sonno non riparatore, difficolt\u00e0 di concentrazione, cinismo verso il lavoro o verso colleghi e clienti, e la sensazione di non ottenere mai risultati "abbastanza" buoni.',
      { type: 'h2', text: 'I segnali da osservare' },
      'Alcuni segnali utili da osservare nel tempo:',
      {
        type: 'list',
        items: [
          'iniziare la giornata gi\u00e0 stanchi',
          'evitare compiti che prima erano gestibili',
          'aumento degli errori o della lentezza nonostante lo sforzo',
          'mal di testa o tensioni muscolari ricorrenti',
          'isolamento relazionale e pensieri sul lavoro anche fuori orario',
        ],
      },
      'Se questi elementi durano settimane e condizionano la vita privata, vale la pena prenderli sul serio.',
      { type: 'h2', text: 'Perch\u00e9 succede' },
      'In contesti italiani spesso convivono smart working, trasferte, turni e aspettative di disponibilit\u00e0 costante: tutto ci\u00f2 pu\u00f2 amplificare la difficolt\u00e0 a mettere confini chiari tra attivit\u00e0 professionale e recupero psicofisico. Il burnout non dipende dalla "debolezza" della persona: nasce da un equilibrio sfasato tra richieste, risorse e riconoscimento.',
      { type: 'h2', text: 'I primi passi' },
      'I primi passi non sono solo "staccare di pi\u00f9", che spesso non basta se il carico resta strutturale. Pu\u00f2 aiutare ridefinire priorit\u00e0 realistiche, recuperare momenti di disconnessione veri (non solo pausa con lo smartphone), parlarne con il medico di base se compaiono sintomi fisici importanti e valutare con la propria azienda eventuali aggiustamenti, dove possibile.',
      { type: 'h2', text: 'Il ruolo del percorso psicologico' },
      'Un percorso psicologico affianca queste scelte: serve a mettere ordine tra emozioni, senso di colpa e paure legate alla performance, e a costruire strategie pi\u00f9 stabili di regolazione dello stress. Intervenire prima che il burnout diventi cronico di solito rende il recupero pi\u00f9 rapido e la ripresa di energia pi\u00f9 credibile.',
      'Se il burnout condiziona lavoro e vita privata e vivi tra Sarnico, Villongo o il basso Lago d\'Iseo, possiamo valutare insieme un percorso in studio a Credaro, comodo da raggiungere in pochi minuti.',
    ],
  },
  {
    slug: 'dipendenza-affettiva',
    date: '7 aprile 2026',
    publishedAt: '2026-04-07T00:00:00.000Z',
    updatedAt: '2026-07-21T00:00:00.000Z',
    readTime: '8 min',
    title: 'Dipendenza affettiva: quando l\'amore diventa un bisogno',
    excerpt:
      'Segnali della dipendenza affettiva, perché nasce e come un percorso psicologico aiuta a ritrovare autonomia emotiva senza rinunciare alla vicinanza.',
    tags: ['Relazioni', 'Dipendenza affettiva'],
    content: [
      'Capita a tutti, prima o poi, di provare un forte attaccamento verso qualcuno. Ma quando il legame con l\'altra persona diventa l\'unica fonte di sicurezza, e la sua assenza genera un vuoto insostenibile, si può parlare di dipendenza affettiva.',
      { type: 'h2', text: 'Non è amare troppo' },
      'Non si tratta di amare troppo. Si tratta di sentire che senza l\'altro non si è abbastanza, di cercare conferme continue, di adattare i propri bisogni per paura di perdere la relazione. Chi vive questa condizione spesso lo fa in silenzio, confondendo la sofferenza con l\'intensità dell\'amore.',
      'In una relazione equilibrata la vicinanza è una scelta: arricchisce, ma non è l\'unica ancora. Nella dipendenza affettiva, invece, la relazione diventa necessaria per sentirsi stabili. Quando l\'altro si allontana, anche solo emotivamente, possono emergere ansia, rumore mentale, senso di vuoto o panico.',
      { type: 'h2', text: 'I segnali più frequenti' },
      'Tra i segnali che si ripetono più spesso:',
      {
        type: 'list',
        items: [
          'difficoltà a prendere decisioni senza il parere del partner',
          'paura costante di essere lasciati',
          'rinuncia ai propri interessi e alle amicizie per assecondare l\'altro',
          'senso di vuoto o ansia quando si è da soli',
          'tendenza a giustificare comportamenti che fanno soffrire, pur di non perdere il legame',
          'oscillazione tra idealizzazione dell\'altro e senso di inadeguatezza personale',
        ],
      },
      'Non tutti questi segnali, presi isolatamente, indicano un problema clinico. Conta la frequenza, l\'intensità e quanto la dinamica limita libertà, sonno, lavoro o relazioni significative.',
      { type: 'h2', text: 'Da dove nasce' },
      'La dipendenza affettiva ha spesso radici nella storia personale: esperienze di trascuratezza emotiva nell\'infanzia, modelli familiari instabili, o relazioni passate in cui il valore personale era condizionato dal comportamento dell\'altro. Non è una colpa: è un modo che la mente ha trovato per proteggersi dal dolore della solitudine.',
      'A volte si intreccia con una bassa autostima: se il valore di sé sembra dipendere dallo sguardo dell\'altro, ogni distanza viene letta come rifiuto. In altri casi emerge dopo una separazione, un lutto o un periodo di forte isolamento, quando il bisogno di contatto diventa più urgente del bisogno di ascoltarsi.',
      {
        type: 'cta',
        before:
          'Riconoscere la dipendenza affettiva è già un primo passo. Se desideri affrontare questo nodo in modo strutturato, puoi approfondire',
        links: [
          { href: '/terapia', label: 'terapia individuale e di coppia' },
          { href: '/contatti', label: 'contattarmi per un primo colloquio' },
        ],
      },
      { type: 'h2', text: 'Cosa aiuta, in concreto' },
      'Il primo passo è riconoscere il meccanismo. Non per giudicarsi, ma per capire che la relazione con sé stessi è la base da cui partire. Può aiutare ricostruire piccoli spazi personali (interessi, amicizie, routine), osservare quando si chiede rassicurazione e distinguere tra bisogno di vicinanza e paura di abbandono.',
      'Un percorso psicologico può aiutare a esplorare queste dinamiche in modo sicuro: comprendere da dove nasce il bisogno, distinguere tra amore e dipendenza, e costruire gradualmente un\'autonomia emotiva che non escluda la vicinanza, ma la renda più libera. Quando la relazione di coppia è in crisi, può essere utile anche un lavoro a due, se entrambi sono disponibili.',
      { type: 'h2', text: 'Quando chiedere aiuto' },
      'Può essere il momento di chiedere supporto quando la paura di perdere l\'altro guida le scelte principali, quando la solitudine diventa intollerabile, quando si resta in relazioni che fanno soffrire, o quando ansia e ruminazione occupano gran parte della giornata. L\'obiettivo non è "non aver più bisogno di nessuno", ma poter stare in relazione senza perdere sé stessi.',
      'Se ti riconosci in queste parole, sappi che chiedere aiuto non significa essere deboli. Significa voler stare meglio nelle relazioni a partire da quella con te stessa/o.',
      'Se vivi tra Credaro, Sarnico o il basso Lago d\'Iseo, un primo colloquio in presenza a Credaro può essere il punto di partenza per ritrovare equilibrio nelle relazioni.',
    ],
  },
  {
    slug: 'ruminazione-mentale-overthinking',
    date: '24 marzo 2026',
    publishedAt: '2026-03-24T00:00:00.000Z',
    readTime: '6 min',
    title: 'Ruminazione mentale e overthinking: segnali e come fermarsi',
    excerpt:
      'Il rimuginio mentale può consumare energie e lucidità. Come riconoscere l\'overthinking, interrompere il circolo e capire quando un confronto psicologico aiuta.',
    tags: ['Benessere emotivo', 'Overthinking'],
    content: [
      'Ripensare a una conversazione per ore, immaginare scenari futuri catastrofici, analizzare ogni dettaglio di una situazione cercando la risposta perfetta: se ti succede spesso, probabilmente conosci bene il rimuginio mentale.',
      { type: 'h2', text: 'Cos\'\u00e8 l\'overthinking' },
      'L\'overthinking non \u00e8 semplice preoccupazione. \u00c8 un circolo in cui la mente torna sugli stessi pensieri senza raggiungere una conclusione. Invece di risolvere il problema, lo ingigantisce. Il risultato \u00e8 spesso stanchezza, difficolt\u00e0 a dormire e una sensazione di paralisi nelle decisioni.',
      { type: 'h2', text: 'Le due forme del rimuginio' },
      'Esistono due forme principali. Il rimuginio retrospettivo guarda al passato: "Avrei dovuto dire un\'altra cosa", "Ho sbagliato tutto". La preoccupazione anticipatoria guarda al futuro: "E se va male?", "E se non ce la faccio?". Entrambe condividono la stessa trappola: danno l\'illusione di avere il controllo, ma in realt\u00e0 lo tolgono.',
      { type: 'h2', text: 'I segnali da osservare' },
      'Alcuni segnali da osservare:',
      {
        type: 'list',
        items: [
          'passare molto tempo a pensare senza arrivare a una decisione',
          'sentirsi mentalmente esausti anche senza fatica fisica',
          'difficolt\u00e0 ad addormentarsi perch\u00e9 la mente non si ferma',
          'cercare rassicurazioni continue dagli altri',
        ],
      },
      { type: 'h2', text: 'Come fermarsi' },
      'Fermare il rimuginio non significa smettere di pensare. Significa imparare a riconoscere quando il pensiero \u00e8 diventato una trappola e non uno strumento. Alcune strategie utili: scrivere i pensieri per "svuotare" la mente, darsi un tempo limitato per riflettere su una questione, e soprattutto tornare al presente attraverso l\'attenzione alle sensazioni fisiche.',
      { type: 'h2', text: 'Quando chiedere aiuto' },
      'Quando il rimuginio diventa una costante e influenza la qualit\u00e0 della vita, un percorso psicologico pu\u00f2 aiutare a comprenderne le radici e a sviluppare strumenti concreti per interrompere il circolo.',
      'Se il rimuginio mentale limita sonno, decisioni e qualit\u00e0 della vita e vivi in zona Sarnico, Credaro o basso Lago d\'Iseo, un confronto in studio pu\u00f2 aiutarti a capire da dove partire.',
    ],
  },
  {
    slug: 'stanchezza-emotiva',
    date: '2 marzo 2026',
    publishedAt: '2026-03-02T00:00:00.000Z',
    updatedAt: '2026-07-21T00:00:00.000Z',
    readTime: '8 min',
    title: 'Stanchezza emotiva: segnali, cause e primi passi utili',
    excerpt:
      'Quando la fatica emotiva dura da settimane: come riconoscerla, cosa la mantiene e quando un percorso psicologico aiuta a recuperare energia e chiarezza.',
    tags: ['Benessere emotivo', 'Stress'],
    content: [
      'Ci sono periodi in cui tutto sembra richiedere uno sforzo sproporzionato. Non si tratta di stanchezza fisica: le ore di sonno possono essere sufficienti, eppure ci si sveglia già senza energia. La motivazione cala, le relazioni pesano, e anche piccole decisioni quotidiane diventano faticose.',
      { type: 'h2', text: 'Cos\'è la stanchezza emotiva' },
      'La stanchezza emotiva è il risultato di un sovraccarico prolungato. Può nascere da situazioni lavorative stressanti, difficoltà relazionali, un lutto non elaborato, o semplicemente dall\'accumulo di tante piccole tensioni che non trovano sfogo. Diversamente dalla stanchezza fisica, non basta una notte di riposo: spesso torna al mattino, come una nebbia che rende tutto più lento e pesante.',
      'A volte si confonde con demotivazione o "carattere". In realtà è un segnale: la mente e il corpo stanno consumando risorse per tenere insieme situazioni che, da sole, non riescono più a sostenere.',
      { type: 'h2', text: 'I segnali più comuni' },
      'I segnali più comuni includono:',
      {
        type: 'list',
        items: [
          'irritabilità insolita',
          'distacco emotivo dalle persone care',
          'difficoltà di concentrazione',
          'sensazione di vuoto o apatia',
          'disturbi del sonno e calo di interesse per ciò che prima dava piacere',
          'sensazione di essere "sempre in debito" con lavoro, famiglia o impegni',
        ],
      },
      'Quando questi segnali durano settimane e iniziano a toccare sonno, relazioni o rendimento, vale la pena non sottovalutarli. La stanchezza emotiva può anche intrecciarsi con burnout, ruminazione mentale o fasi di ansia che consumano energie senza una causa unica e chiara.',
      { type: 'h2', text: 'Il senso di colpa' },
      'Uno degli aspetti più insidiosi è che chi vive questa condizione spesso si sente in colpa. "Non ho motivo di stare così", "Altri stanno peggio". Ma la stanchezza emotiva non ha bisogno di giustificazioni: è un segnale che il corpo e la mente stanno chiedendo attenzione.',
      'Il senso di colpa, paradossalmente, aumenta il carico: ci si spinge a fare di più, a sembrare "in forma", a non deludere. Così il recupero diventa ancora più difficile.',
      {
        type: 'cta',
        before:
          'Se la stanchezza emotiva sta diventando una costante, può aiutare capire come funziona un',
        links: [
          { href: '/terapia', label: 'percorso di terapia individuale' },
          { href: '/contatti', label: 'primo colloquio senza impegno' },
        ],
      },
      { type: 'h2', text: 'Primi passi utili' },
      'I primi passi utili includono: ridurre dove possibile gli impegni non essenziali, parlare con qualcuno di fiducia di come ci si sente, e soprattutto non aspettare che la situazione si risolva da sola. Può aiutare anche recuperare piccole routine di riposo reale (non solo scrolling), e distinguere tra "devo" e "posso rinviare".',
      'Se la stanchezza emotiva dura da settimane e influenza il funzionamento quotidiano, può essere il momento di affidarsi a un percorso psicologico per comprendere cosa la mantiene e come recuperare energia e chiarezza. Il lavoro non è solo "staccare": è capire quali pressioni interne ed esterne stanno consumando le risorse.',
      { type: 'h2', text: 'Quando chiedere aiuto' },
      'Vale la pena rivolgersi a un professionista quando la fatica emotiva non migliora con il riposo, quando compare distacco dalle persone care, quando il sonno resta frammentato, o quando si ha la sensazione di funzionare "in automatico". Un primo colloquio serve a mettere ordine: capire se si tratta di stress prolungato, di un burnout, di un lutto non elaborato o di un disagio che richiede un lavoro più strutturato.',
      'Se ti riconosci in questi segnali e vivi tra Credaro, Sarnico o il basso Lago d\'Iseo, un primo colloquio in presenza può aiutarti a capire cosa sta consumando le tue energie e da dove ripartire.',
    ],
  },
  {
    slug: 'autostima-bassa',
    date: '16 febbraio 2026',
    publishedAt: '2026-02-16T00:00:00.000Z',
    updatedAt: '2026-07-21T00:00:00.000Z',
    readTime: '8 min',
    title: 'Autostima bassa: segnali, errori comuni e percorso psicologico',
    excerpt:
      'Come riconoscere autosvalutazione e paura del giudizio, distinguere autostima e sicurezza, e quando un percorso psicologico aiuta a cambiare il rapporto con sé.',
    tags: ['Autostima', 'Benessere emotivo'],
    content: [
      'L\'autostima è il modo in cui ci percepiamo: il valore che ci attribuiamo, la fiducia nelle nostre capacità, la convinzione di meritare rispetto e affetto. Quando è bassa, ogni aspetto della vita quotidiana ne risente.',
      { type: 'h2', text: 'Come si riconosce la bassa autostima' },
      'Chi convive con una bassa autostima spesso non se ne rende conto in modo chiaro. Alcuni segnali ricorrenti:',
      {
        type: 'list',
        items: [
          'difficoltà ad accettare complimenti',
          'tendenza a paragonarsi costantemente agli altri',
          'paura intensa del giudizio',
          'rinuncia a opportunità per paura di fallire',
          'difficoltà a porre dei limiti nelle relazioni',
          'voce interiore critica che commenta ogni scelta',
        ],
      },
      'Questi segnali possono apparire "normali" perché accompagnano da anni. Diventano rilevanti quando guidano decisioni importanti: lavoro, relazioni, studio, o quando producono ansia, evitamento e fatica cronica.',
      { type: 'h2', text: 'L\'errore più comune' },
      'Un errore comune è pensare che l\'autostima dipenda dai risultati. "Quando raggiungerò quel traguardo, starò meglio". In realtà, il meccanismo funziona al contrario: è la percezione di sé che condiziona il modo in cui si affrontano le sfide, non viceversa.',
      'Per questo il perfezionismo e l\'ansia da prestazione spesso camminano insieme alla bassa autostima: si alza l\'asticella per sentirsi "abbastanza", ma il sollievo dura poco e il giudizio interno resta.',
      { type: 'h2', text: 'Autostima e sicurezza non sono la stessa cosa' },
      'Un altro malinteso frequente riguarda la differenza tra autostima e sicurezza di sé. Si può apparire sicuri e competenti all\'esterno, ma sentirsi profondamente inadeguati dentro. Questa discrepanza genera una fatica invisibile che nel tempo può portare a burnout, ansia o ritiro sociale.',
      {
        type: 'cta',
        before:
          'Se ti riconosci in questo scarto tra come appari e come ti senti, puoi approfondire',
        links: [
          { href: '/terapia', label: 'come funziona la terapia individuale' },
          { href: '/contatti', label: 'fissare un primo colloquio' },
        ],
      },
      { type: 'h2', text: 'Da dove nasce' },
      'La bassa autostima ha quasi sempre radici nella storia personale: messaggi ricevuti durante l\'infanzia, esperienze di svalutazione, confronti sistematici con fratelli o compagni, oppure un ambiente familiare in cui l\'errore veniva vissuto come fallimento. Non è una sentenza definitiva: è un apprendimento che può essere rivisto.',
      { type: 'h2', text: 'Il percorso psicologico' },
      'Un percorso psicologico non punta a "gonfiare" l\'autostima con frasi motivazionali. Il lavoro è più profondo: esplorare come si è costruita questa immagine di sé, riconoscere le convinzioni che la mantengono, e sperimentare gradualmente un modo diverso di guardarsi, più realistico e più compassionevole.',
      'Nella pratica, questo può significare lavorare su paura del giudizio, bisogno di conferma, difficoltà a dire no e schemi relazionali in cui ci si mette in secondo piano. L\'obiettivo non è diventare "invulnerabili", ma poter scegliere senza partire già sconfitti.',
      { type: 'h2', text: 'Quando chiedere aiuto' },
      'Può essere utile chiedere supporto quando la critica interna limita scelte importanti, quando le relazioni sono segnate da paura di non bastare, o quando ansia e perfezionismo consumano energie ogni giorno. Un primo colloquio serve a capire da dove partire e quale tipo di lavoro è più adatto.',
      'Se la bassa autostima condiziona relazioni, lavoro o scelte quotidiane e vivi in zona Credaro, Sarnico o basso Lago d\'Iseo, un primo colloquio in studio può aiutarti a capire da dove partire.',
    ],
  },
  {
    slug: 'social-network-adolescenza',
    date: '9 febbraio 2026',
    publishedAt: '2026-02-09T00:00:00.000Z',
    readTime: '6 min',
    title: 'Social network e adolescenza: rischi, segnali e strategie',
    excerpt:
      'Come i social influenzano autostima, relazioni e sonno in adolescenza: rischi, segnali da osservare e quando può essere utile un confronto psicologico.',
    tags: ['Adolescenza', 'Social network'],
    content: [
      'I social network fanno parte della vita quotidiana degli adolescenti. Non si tratta di demonizzarli, ma di comprendere il loro impatto su una fase della vita in cui l\'identit\u00e0 \u00e8 ancora in costruzione e il bisogno di appartenenza \u00e8 fortissimo.',
      { type: 'h2', text: 'L\'impatto dei social in adolescenza' },
      'La ricerca scientifica evidenzia che un uso eccessivo dei social pu\u00f2 influenzare negativamente l\'autostima, la qualit\u00e0 del sonno, la capacit\u00e0 di concentrazione e la percezione del proprio corpo. Il confronto costante con immagini filtrate e vite apparentemente perfette alimenta un senso di inadeguatezza che molti adolescenti faticano a gestire.',
      { type: 'h2', text: 'I segnali a cui prestare attenzione' },
      'Alcuni segnali a cui prestare attenzione:',
      {
        type: 'list',
        items: [
          'cambiamenti improvvisi nell\'umore dopo l\'uso dei social',
          'isolamento dalle relazioni di persona',
          'preoccupazione eccessiva per "like" e commenti',
          'difficolt\u00e0 ad addormentarsi per lo smartphone a letto',
          'calo nel rendimento scolastico',
        ],
      },
      { type: 'h2', text: 'Come comportarsi come genitori' },
      'Come genitori, la reazione pi\u00f9 naturale \u00e8 vietare o controllare. Ma l\'approccio pi\u00f9 efficace \u00e8 diverso: mantenere aperto il dialogo, mostrare interesse genuino per il mondo digitale dei figli, e aiutarli a sviluppare un pensiero critico rispetto a ci\u00f2 che vedono online.',
      { type: 'h2', text: 'Strategie concrete' },
      'Alcune strategie concrete: stabilire insieme delle regole sull\'uso (non imposte dall\'alto), creare momenti quotidiani senza dispositivi, e soprattutto essere un modello coerente, difficile chiedere a un adolescente di staccarsi dal telefono se noi stessi siamo sempre connessi.',
      { type: 'h2', text: 'Quando rivolgersi a un professionista' },
      'Se un adolescente mostra segni di disagio legati ai social, ritiro sociale, ansia, disturbi alimentari, autolesionismo, \u00e8 importante non minimizzare e valutare un confronto con un professionista.',
      'Se vivi tra Sarnico, Villongo o il basso Lago d\'Iseo e stai valutando un supporto per un figlio adolescente, ricevo in presenza a Credaro: il primo colloquio serve a capire insieme la situazione e la strada pi\u00f9 adatta.',
    ],
  },
  {
    slug: 'ansia-attacchi-panico',
    date: '6 febbraio 2026',
    publishedAt: '2026-02-06T00:00:00.000Z',
    readTime: '6 min',
    title: 'Ansia e attacchi di panico: quando chiedere aiuto',
    excerpt:
      'Ansia e attacchi di panico: come riconoscerli, cosa li alimenta e quando un percorso psicologico può aiutare a riprendere controllo, senza minimizzare i sintomi.',
    tags: ['Ansia', 'Attacchi di panico'],
    content: [
      'L\'ansia \u00e8 una risposta naturale del corpo. Diventa un problema quando \u00e8 sproporzionata rispetto alla situazione, si presenta senza un motivo apparente, oppure diventa cos\u00ec intensa da limitare la vita quotidiana.',
      { type: 'h2', text: 'Cos\'\u00e8 un attacco di panico' },
      'Un attacco di panico \u00e8 un\'esperienza spaventante: tachicardia, sensazione di soffocamento, tremori, vertigini, paura di morire o di perdere il controllo. Chi lo vive per la prima volta spesso pensa di avere un infarto. La paura che possa ripetersi genera un circolo vizioso: l\'ansia dell\'ansia.',
      { type: 'h2', text: 'I falsi miti sull\'ansia' },
      'Ci sono diversi falsi miti sull\'ansia che \u00e8 importante sfatare. "L\'ansia \u00e8 solo una questione di volont\u00e0": no, \u00e8 una condizione che coinvolge corpo e mente. "Se non ho un motivo valido non posso stare in ansia": l\'ansia pu\u00f2 manifestarsi anche in assenza di cause evidenti. "Basta distrarsi e passa": le strategie di evitamento funzionano nel breve periodo, ma mantengono il problema.',
      { type: 'h2', text: 'Quando chiedere aiuto' },
      'Alcuni segnali che suggeriscono di chiedere supporto:',
      {
        type: 'list',
        items: [
          'evitare situazioni per paura che scatenino ansia',
          'difficolt\u00e0 a svolgere le attivit\u00e0 quotidiane',
          'disturbi del sonno persistenti',
          'tensione muscolare cronica',
          'la sensazione che l\'ansia occupi sempre pi\u00f9 spazio nella vita',
        ],
      },
      { type: 'h2', text: 'Come funziona un percorso per l\'ansia' },
      'Un percorso psicologico per l\'ansia non si limita a insegnare tecniche di rilassamento. Lavora sulle radici: comprendere cosa alimenta l\'ansia, quali pensieri e situazioni la attivano, e come il corpo e la mente possono imparare a regolarla in modo pi\u00f9 efficace.',
      'L\'ansia si pu\u00f2 affrontare. Non serve aspettare che diventi insostenibile per chiedere aiuto: prima si interviene, pi\u00f9 veloce \u00e8 il percorso.',
      'Se l\'ansia o gli attacchi di panico limitano la tua vita e vivi tra Credaro, Sarnico o il basso Lago d\'Iseo, un primo colloquio in presenza a Credaro pu\u00f2 aiutarti a capire da dove iniziare.',
    ],
  },
  {
    slug: 'terapia-di-coppia',
    date: '6 febbraio 2026',
    publishedAt: '2026-02-06T00:00:00.000Z',
    readTime: '5 min',
    title: 'Terapia di coppia: segnali precoci e cosa aspettarsi dal primo colloquio',
    excerpt:
      'Terapia di coppia: i segnali precoci, cosa aspettarsi dal primo colloquio e quando un percorso a due può sbloccare un circolo che da soli non si scioglie.',
    tags: ['Coppia', 'Relazioni'],
    content: [
      'La terapia di coppia non \u00e8 l\'ultimo tentativo prima della separazione. Al contrario, funziona meglio quando si interviene presto, prima che le incomprensioni si cristallizzino in rancori profondi.',
      { type: 'h2', text: 'Quando pu\u00f2 servire un supporto di coppia' },
      'Alcuni segnali che indicano che potrebbe essere utile un supporto:',
      {
        type: 'list',
        items: [
          'litigare sempre sugli stessi temi senza arrivare a una soluzione',
          'sentirsi distanti emotivamente pur vivendo sotto lo stesso tetto',
          'difficolt\u00e0 a comunicare bisogni e aspettative',
          'la sensazione che la relazione sia pi\u00f9 fonte di stress che di supporto',
        ],
      },
      { type: 'h2', text: 'Non \u00e8 un tribunale' },
      'Spesso le coppie arrivano in studio con l\'idea di capire "chi ha ragione". In realt\u00e0, la terapia di coppia non funziona come un tribunale. L\'obiettivo \u00e8 comprendere il funzionamento della relazione: quali dinamiche si ripetono, come ciascuno contribuisce al problema, e cosa si pu\u00f2 cambiare.',
      { type: 'h2', text: 'Come si svolge il primo colloquio' },
      'Il primo colloquio \u00e8 un momento di conoscenza reciproca. La terapeuta ascolta entrambi i partner, esplora la storia della coppia, e insieme si definiscono gli obiettivi del percorso. Non ci sono giudizi, non si prende le parti di nessuno.',
      '\u00c8 normale sentirsi a disagio all\'idea di parlare dei propri problemi di coppia davanti a un estraneo. Ma nella maggior parte dei casi, dopo il primo incontro, entrambi i partner riferiscono di sentirsi pi\u00f9 leggeri per aver finalmente trovato uno spazio dove poter parlare apertamente.',
      { type: 'h2', text: 'Quanto dura il percorso' },
      'La durata del percorso varia: alcune coppie beneficiano di pochi incontri focalizzati, altre richiedono un lavoro pi\u00f9 lungo. L\'importante \u00e8 la disponibilit\u00e0 di entrambi a mettersi in gioco.',
      'Se vivete tra Sarnico, Paratico o il basso Lago d\'Iseo e state valutando un supporto di coppia, il primo colloquio si svolge di norma in presenza a Credaro, in uno studio comodo da raggiungere per entrambi.',
    ],
  },
];

export function getAllArticles(): Article[] {
  return articles;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getAllSlugs(): string[] {
  return articles.map((a) => a.slug);
}

export interface ArticleHero {
  src: string;
  alt: string;
}

const articleHeroes: Record<string, ArticleHero> = {
  'senso-di-colpa-quando-pesa': {
    src: '/assets/approfondimenti/approfondimenti-senso-di-colpa.webp',
    alt: 'Senso di colpa: sedia vuota alla finestra e taccuino chiuso, quando il peso resta anche senza un torto chiaro',
  },
  'solitudine-sentirsi-soli': {
    src: '/assets/approfondimenti/approfondimenti-solitudine.webp',
    alt: 'Solitudine: sedia vuota al tavolo e luce calda, quando la vicinanza manca anche in casa',
  },
  'rabbia-quando-esplode-o-si-trattiene': {
    src: '/assets/approfondimenti/approfondimenti-rabbia.webp',
    alt: 'Rabbia: tensione contenuta e bisogno di dare forma a ciò che brucia sotto pelle',
  },
  'gelosia-nelle-relazioni': {
    src: '/assets/approfondimenti/approfondimenti-gelosia.webp',
    alt: 'Gelosia nelle relazioni: quando il sospetto occupa spazio tra due persone',
  },
  'confini-personali-dire-di-no': {
    src: '/assets/approfondimenti/approfondimenti-confini-personali.webp',
    alt: 'Confini personali: taccuino chiuso sul tavolo e vista sul lago, spazio per un limite gentile',
  },
  'rientro-settembre-dopo-vacanze': {
    src: '/assets/approfondimenti/approfondimenti-rientro-settembre.webp',
    alt: 'Rientro a settembre: taccuino aperto e caffè vicino alla finestra, inizio di una nuova stagione',
  },
  'vacanze-mente-staccare': {
    src: '/assets/approfondimenti/approfondimenti-vacanze-mente.webp',
    alt: 'Vacanze e mente: terrazza quieta sul lago, libro chiuso e telefono a faccia in giù',
  },
  'separazione-fine-relazione': {
    src: '/assets/approfondimenti/approfondimenti-separazione.webp',
    alt: 'Separazione e fine di una relazione: spazio per elaborare il distacco',
  },
  'elaborazione-lutto-perdita': {
    src: '/assets/approfondimenti/approfondimenti-lutto.webp',
    alt: 'Elaborazione del lutto: spazio silenzioso per il dolore e la ricostruzione',
  },
  'ansia-sociale-timidezza': {
    src: '/assets/approfondimenti/approfondimenti-ansia-sociale.webp',
    alt: 'Ansia sociale: disagio in contesti con altre persone e paura del giudizio',
  },
  'perfezionismo-ansia-da-prestazione': {
    src: '/assets/approfondimenti/approfondimenti-perfezionismo.webp',
    alt: 'Perfezionismo e ansia da prestazione: pressione di dover fare tutto bene',
  },
  'insonnia-ansia-sonno': {
    src: '/assets/approfondimenti/approfondimenti-insonnia.webp',
    alt: 'Insonnia e ansia la sera: mente attiva quando il corpo è stanco',
  },
  'burnout-lavoro-italia': {
    src: '/assets/approfondimenti/approfondimenti-burnout.webp',
    alt: 'Segni di burnout sul lavoro: fatica e bisogno di pausa',
  },
  'dipendenza-affettiva': {
    src: '/assets/approfondimenti/approfondimenti-dipendenza-affettiva.webp',
    alt: 'Dipendenza affettiva: legami stretti e paura di perdere l\'altro',
  },
  'ruminazione-mentale-overthinking': {
    src: '/assets/approfondimenti/approfondimenti-ruminazione.webp',
    alt: 'Ruminazione mentale: pensieri che girano senza trovare una uscita',
  },
  'stanchezza-emotiva': {
    src: '/assets/approfondimenti/approfondimenti-stanchezza-emotiva.webp',
    alt: 'Stanchezza emotiva: esaurimento che non passa con il solo riposo',
  },
  'autostima-bassa': {
    src: '/assets/approfondimenti/approfondimenti-autostima.webp',
    alt: 'Autostima bassa: fatica a riconoscere il proprio valore',
  },
  'social-network-adolescenza': {
    src: '/assets/approfondimenti/approfondimenti-adolescenza-social.webp',
    alt: 'Adolescenti e social: equilibrio tra mondo digitale e benessere',
  },
  'ansia-attacchi-panico': {
    src: '/assets/approfondimenti/approfondimenti-ansia-panico.webp',
    alt: 'Ansia e attacchi di panico: corpo in allerta e bisogno di calma',
  },
  'terapia-di-coppia': {
    src: '/assets/approfondimenti/approfondimenti-terapia-coppia.webp',
    alt: 'Terapia di coppia: spazio per parlarsi e ritrovare dialogo',
  },
};

const defaultHero: ArticleHero = {
  src: '/assets/approfondimenti/approfondimenti-perfezionismo.webp',
  alt: 'Approfondimento di psicologia e benessere emotivo',
};

export function getArticleHero(slug: string): ArticleHero {
  return articleHeroes[slug] ?? defaultHero;
}

export function getRelatedArticles(slug: string, limit = 3): Article[] {
  const current = getArticleBySlug(slug);
  if (!current) return [];

  const scored = articles
    .filter((a) => a.slug !== slug)
    .map((a) => ({
      article: a,
      score: a.tags.filter((tag) => current.tags.includes(tag)).length,
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (
        new Date(b.article.publishedAt).getTime() -
        new Date(a.article.publishedAt).getTime()
      );
    });

  const withSharedTags = scored.filter(({ score }) => score > 0).slice(0, limit);
  if (withSharedTags.length >= limit) {
    return withSharedTags.map(({ article }) => article);
  }

  const usedSlugs = new Set([slug, ...withSharedTags.map(({ article }) => article.slug)]);
  const fallback = scored
    .filter(({ article }) => !usedSlugs.has(article.slug))
    .slice(0, limit - withSharedTags.length);

  return [...withSharedTags, ...fallback].map(({ article }) => article);
}
