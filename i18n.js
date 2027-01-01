/*
  Testi del sito in sei lingue. Nessuna libreria: funziona su GitHub Pages.

  Priorità della lingua:
  1. parametro URL valido (?lang=it|en|de|es|fr|pt, anche en-US o pt-BR)
  2. scelta manuale salvata nel browser
  3. lingua del browser
  4. inglese

  La scelta si salva solo quando si usa il selettore.
  Se il browser blocca il salvataggio, la pagina continua a funzionare.
*/
(function () {
  var CODES = ["it", "en", "de", "es", "fr", "pt"];
  var NAMES = {
    it: "Italiano",
    en: "English",
    de: "Deutsch",
    es: "Español",
    fr: "Français",
    pt: "Português"
  };
  var LOCALES = {
    it: "it_IT",
    en: "en_US",
    de: "de_DE",
    es: "es_ES",
    fr: "fr_FR",
    pt: "pt_PT"
  };
  var STORAGE_KEY = "mbg-lang";

  var MESSAGES = {
    it: {
      "meta.title": "My Bike Garage | Hope & Trust",
      "meta.description": "App di Hope & Trust per Android e iPhone. Organizza garage, tecnica, officina, spese e documenti delle tue biciclette, con esportazione Excel.",
      "meta.og": "Tutte le informazioni delle tue biciclette in un unico posto. App per Android e iPhone, con licenza permanente e senza abbonamento.",
      "meta.twitter": "Garage, tecnica, officina, spese, autonomia e ricariche delle tue biciclette, con esportazione Excel.",
      "meta.jsonld": "Organizza in un unico posto le informazioni delle tue biciclette: garage, tecnica, officina, spese, documenti ed esportazioni.",
      "meta.offer": "Licenza permanente, pagamento unico, prezzo in Italia. Gli acquisti su Google Play e sull'App Store sono separati.",
      "a11y.skip": "Vai al contenuto",
      "a11y.newTab": " (si apre in una nuova scheda)",
      "a11y.facebook": "Facebook di My Bike Garage (si apre in una nuova scheda)",
      "a11y.instagram": "Instagram di My Bike Garage (si apre in una nuova scheda)",
      "nav.aria": "Sezioni della pagina",
      "nav.open": "Apri il menu",
      "nav.close": "Chiudi il menu",
      "nav.benefits": "Vantaggi",
      "nav.features": "Funzioni",
      "nav.gallery": "Galleria",
      "nav.license": "Licenza",
      "nav.faq": "Domande",
      "nav.download": "Scarica",
      "lang.choose": "Lingua",
      "hero.eyebrow": "Per Android e iPhone",
      "hero.lead": "Tutte le informazioni delle tue biciclette, organizzate in un unico posto: garage, tecnica, officina, spese, documenti ed esportazioni.",
      "hero.byline": "Un’applicazione di Hope & Trust.",
      "hero.note": "Prova gratuita di 7 giorni dall’attivazione: continua anche se non usi l’app e non è rinnovabile. Poi licenza permanente, senza abbonamento.",
      "store.googleAlt": "Disponibile su Google Play",
      "store.appleAlt": "Scarica su App Store",
      "why.eyebrow": "Perché usarla",
      "why.title": "Il garage delle tue bici, sul telefono",
      "why.lead": "My Bike Garage riunisce in una sola app ciò che di solito resta sparso tra fogli, note e memoria: la scheda di ogni bicicletta e il lavoro che ci fai sopra.",
      "why.place.title": "Un unico posto",
      "why.place.text": "Marca, modello, chilometri, interventi, pneumatici, spese, note e fotografie stanno insieme, bici per bici.",
      "why.device.title": "Dati sul dispositivo",
      "why.device.text": "Le informazioni restano sul telefono. Non serve un account Hope & Trust per usare l’app.",
      "why.backup.title": "Una copia quando serve",
      "why.backup.text": "Puoi creare un backup e ripristinarlo. Il file lo conservi tu: Hope & Trust non lo tiene su un proprio server.",
      "feat.eyebrow": "Cosa puoi fare",
      "feat.title": "Le funzioni dell’app",
      "feat.lead": "Ogni voce qui sotto è una parte di My Bike Garage.",
      "feat.garage.title": "Garage",
      "feat.garage.text": "Più biciclette nello stesso elenco, con tipologia, stato, peso, ruote, acquisto e chilometraggio. Puoi aggiornare il contachilometri e consultare lo storico delle letture. Se c’è una fattura, il riquadro Acquisto è evidenziato, mostra la graffetta e la apre. Senza fattura resta neutro e non si preme. Le note inserite si vedono nell’anteprima della scheda.",
      "feat.maint.title": "Manutenzioni",
      "feat.maint.text": "Manutenzioni programmate singole o ricorrenti, con scadenze per tempo, chilometri, ore di utilizzo o dislivello. Preavvisi e promemoria aiutano a rispettarle; gli interventi eseguiti restano nello storico.",
      "feat.workshop.title": "Officina",
      "feat.workshop.text": "In Tecnica segui percorrenza, montaggi, smontaggi, sostituzioni e reinstallazioni dei componenti, con storico e trasferimenti tra biciclette. Trovi anche configurazioni delle sospensioni, biomeccanica e setup per i tracciati. In Officina gestisci tagliandi, coppie di serraggio, guasti e prodotti preferiti. In Assistenza trovi i recapiti dei marchi del catalogo, scegli il Paese e vedi quando l’assistenza passa dal rivenditore.",
      "feat.distance.title": "Chilometraggi",
      "feat.distance.text": "Aggiorni il contachilometri e consulti lo storico delle letture. I chilometri si inseriscono a mano oppure, se colleghi Training Camp, si importano dalle uscite: il collegamento è facoltativo. Quando aggiorni il chilometraggio, si aggiornano anche le percorrenze di pneumatici e componenti.",
      "feat.tires.title": "Pneumatici",
      "feat.tires.text": "Una scheda per i copertoni montati, con data di montaggio, pressione e distanza percorsa.",
      "feat.expenses.title": "Spese",
      "feat.expenses.text": "Data, importo, descrizione e tipologia di ogni spesa: ricambi, manutenzione, accessori, abbigliamento, assicurazione o altro.",
      "feat.stats.title": "Statistiche",
      "feat.stats.text": "Totale spese, suddivisione per tipologia e andamento nel tempo, più la distanza percorsa. Per le e-bike controlli autonomia e consumi, statistiche delle ricariche e cicli equivalenti stimati della batteria.",
      "feat.export.title": "Esportazione dati",
      "feat.export.text": "Esporta i dati delle tue biciclette in un unico file Excel, scegliendo biciclette e categorie. Le informazioni sono organizzate in più fogli, con intestazioni e filtri. Esporta anche spese e pneumatici in CSV oppure conserva un archivio strutturato in XML. Salva o condividi direttamente i file esportati. Excel, CSV e XML non si usano per ripristinare i dati nell’app.",
      "feat.photos.title": "Fotografie",
      "feat.photos.text": "Una foto della bicicletta e immagini associate alle informazioni gestite nell’app, anche in officina.",
      "feat.backup.title": "Backup e ripristino",
      "feat.backup.text": "Crei tu la copia e scegli quali dati includere. Dal ripristino ricarichi un backup già salvato: è così che i dati tornano nell’app. La licenza non entra nel file.",
      "gallery.eyebrow": "Schermate",
      "gallery.title": "Galleria",
      "gallery.lead": "Schermate originali di My Bike Garage, dalla scheda della bici all’esportazione Excel.",
      "gallery.empty": "Le schermate dell’app non sono ancora state pubblicate in questa pagina.",
      "gallery.prev": "Screenshot precedente",
      "gallery.next": "Screenshot successivo",
      "gallery.track": "Screenshot di My Bike Garage",
      "gallery.count": "Immagine {n} di {total}",
      "license.eyebrow": "Licenza",
      "license.title": "Prova, poi un solo pagamento",
      "license.lead": "Niente abbonamento. Dopo la prova, l’accesso continua con una licenza permanente.",
      "license.trial.title": "Prova gratuita",
      "license.trial.price": "7 giorni",
      "license.trial.text": "7 giorni dall’attivazione. Continua anche se non usi l’app e non può essere rinnovata. Al termine, per continuare a usare l’app è necessario acquistare la licenza permanente.",
      "license.full.title": "Licenza permanente",
      "license.full.price": "4,99 €",
      "license.full.text": "Prezzo in Italia, una volta sola. Sblocca l’app senza limite di tempo e senza rinnovo. Lo store mostra il prezzo nel tuo account prima della conferma.",
      "license.callout": "Gli acquisti Android e iPhone sono separati. Una licenza comprata su Google Play non sblocca l’app su iPhone, e una licenza comprata sull’App Store non sblocca l’app su Android.",
      "faq.eyebrow": "Domande",
      "faq.title": "Prima di installarla",
      "faq.offline.q": "Si può usare senza connessione?",
      "faq.offline.a": "I dati delle biciclette restano sul dispositivo e non serve un account Hope & Trust. Una connessione serve per aggiornare i tassi di cambio tra euro, dollaro e sterlina, per acquistare o ripristinare la licenza nello store, per collegare Training Camp e importare i chilometri, e per aggiornare il catalogo Assistenza.",
      "faq.backup.q": "Come funzionano backup e ripristino?",
      "faq.backup.a": "Il backup lo avvii tu. Scegli quali categorie includere: impostazioni, biciclette, fotografie, manutenzioni, spese, pneumatici, officina e altri dati inseriti. Puoi conservare i backup in locale e collegare una cartella cloud già presente sul telefono. Hope & Trust non conserva questi file su un proprio server. Dalla schermata di ripristino ricarichi una copia già salvata. La licenza non viene copiata nel file.",
      "faq.trial.q": "Quanto dura la prova?",
      "faq.trial.a": "La prova dura 7 giorni dall’attivazione e scade anche se non usi l’app durante questo periodo. Al termine non può essere rinnovata: per continuare a usare l’app è necessario acquistare la licenza permanente.",
      "faq.sub.q": "L’acquisto è un abbonamento?",
      "faq.sub.a": "No. È un pagamento unico. In Italia la licenza permanente costa 4,99 €. Non c’è un canone periodico. Il prezzo che lo store mostra prima della conferma è quello valido per il tuo account.",
      "faq.move.q": "Posso spostare i dati su un altro telefono?",
      "faq.move.a": "I dati si trasferiscono creando un backup e ripristinandolo sull’altro dispositivo. La licenza non è dentro quel file. Sul nuovo telefono, con lo stesso account dello store, usa «Ripristina acquisto». Un acquisto Google Play vale per Android; un acquisto App Store vale per iPhone. Non si trasferiscono da uno store all’altro.",
      "download.eyebrow": "Download",
      "download.title": "Installa My Bike Garage",
      "download.note": "Scegli lo store del tuo telefono.",
      "social.title": "Seguici anche sui social",
      "footer.role": "Editore di My Bike Garage.",
      "footer.privacy": "Privacy Policy",
      "lightbox.label": "Screenshot ingrandito",
      "lightbox.close": "Chiudi",
      "shots.garage": "Schermata Garage: Raymon Trailray 150, E-bike in strada, riquadro Acquisto con graffetta e chilometraggio 662 Km",
      "shots.riepilogo": "Schermata Riepilogo: grafico delle spese per categoria, totale 440,78 euro e distanza percorsa 662 Km",
      "shots.officina": "Schermata Officina: manutenzioni programmate, tagliandi, coppie di serraggio, guasti e prodotti preferiti",
      "shots.spese": "Schermata Spese: pedali SPD, siringa per lattice, liquido antiforatura e altre voci con data e importo",
      "shots.tecnica": "Schermata Tecnica: pneumatici, sospensioni, componenti, motore e batteria, biomeccanica e setup tracciati",
      "shots.pneumatici": "Schermata Pneumatici: due copertoni Schwalbe in uso, con data di montaggio, pressione e percorrenza di 662 Km",
      "shots.sospensioni": "Schermata Sospensioni: forcella e mono in uso, con regolazioni, nota e distanza percorsa",
      "shots.motore": "Schermata Motore e batteria: specifiche, autonomia, cicli di ricarica e interventi",
      "shots.autonomia": "Schermata Autonomia: ciclo chiuso da 144 km, batteria dal 100% al 9% e ricarica registrata",
      "shots.ricariche": "Schermata Cicli di ricarica: cicli equivalenti stimati, ricariche registrate, energia, ultima ricarica e media",
      "shots.manutenzioni": "Schermata Manutenzioni programmate: tagliando e catena, con intervallo chilometrico e stato In regola",
      "shots.excel": "Schermata Esportazione Excel: scelta delle biciclette e delle categorie, con il pulsante Esporta"
    },
    en: {
      "meta.title": "My Bike Garage | Hope & Trust",
      "meta.description": "Hope & Trust app for Android and iPhone. Organize garage, technical setup, workshop, expenses, and documents for your bicycles, with a full Excel export.",
      "meta.og": "All of your bicycle information in one place. An app for Android and iPhone, with a permanent license and no subscription.",
      "meta.twitter": "Garage, technical setup, workshop, expenses, range, and charge cycles for your bicycles, with an Excel export.",
      "meta.jsonld": "Organize your bicycle information in one place: garage, technical setup, workshop, expenses, documents, and exports.",
      "meta.offer": "Permanent license, one-time payment, price in Italy. Purchases on Google Play and the App Store are separate.",
      "a11y.skip": "Skip to content",
      "a11y.newTab": " (opens in a new tab)",
      "a11y.facebook": "My Bike Garage on Facebook (opens in a new tab)",
      "a11y.instagram": "My Bike Garage on Instagram (opens in a new tab)",
      "nav.aria": "Page sections",
      "nav.open": "Open menu",
      "nav.close": "Close menu",
      "nav.benefits": "Benefits",
      "nav.features": "Features",
      "nav.gallery": "Gallery",
      "nav.license": "License",
      "nav.faq": "Questions",
      "nav.download": "Download",
      "lang.choose": "Language",
      "hero.eyebrow": "For Android and iPhone",
      "hero.lead": "All of your bicycle information, organized in one place: garage, technical setup, workshop, expenses, documents, and exports.",
      "hero.byline": "An app by Hope & Trust.",
      "hero.note": "7-day free trial from activation: it keeps running even if you do not use the app, and it cannot be renewed. Then a permanent license, with no subscription.",
      "store.googleAlt": "Get it on Google Play",
      "store.appleAlt": "Download on the App Store",
      "why.eyebrow": "Why use it",
      "why.title": "Your bike garage, on your phone",
      "why.lead": "My Bike Garage brings together in one app what usually stays scattered across sheets, notes, and memory: each bicycle’s record and the work you do on it.",
      "why.place.title": "One place",
      "why.place.text": "Brand, model, mileage, service, tires, expenses, notes, and photos stay together, bike by bike.",
      "why.device.title": "Data on the device",
      "why.device.text": "The information stays on the phone. You do not need a Hope & Trust account to use the app.",
      "why.backup.title": "A copy when you need one",
      "why.backup.text": "You can create a backup and restore it. You keep the file: Hope & Trust does not store it on its own server.",
      "feat.eyebrow": "What you can do",
      "feat.title": "App features",
      "feat.lead": "Each item below is a part of My Bike Garage.",
      "feat.garage.title": "Garage",
      "feat.garage.text": "Several bicycles in the same list, with type, status, weight, wheels, purchase, and mileage. You can update the odometer and view the reading history. If an invoice is attached, the Purchase tile is highlighted, shows a paperclip, and opens it. Without an invoice it stays neutral and does not open. Notes you enter are visible in the card preview.",
      "feat.maint.title": "Maintenance",
      "feat.maint.text": "One-off or recurring scheduled maintenance, due by time, mileage, hours of use, or elevation gain. Advance warnings and reminders help you keep on schedule; completed maintenance stays in the history.",
      "feat.workshop.title": "Workshop",
      "feat.workshop.text": "Technical tracks component mileage, fitting, removal, replacement, and reinstallation, with a history and transfers between bicycles. It also includes suspension configurations, bike fit, and trail-specific setups. Workshop covers services, torque settings, faults, and favorite products. Support lists brand contacts from the catalog, lets you choose the country, and shows when support goes through the dealer.",
      "feat.distance.title": "Mileage",
      "feat.distance.text": "You update the odometer and view the reading history. Kilometers can be entered by hand or, if you connect Training Camp, imported from your rides: the connection is optional. When you update the mileage, tire and component distances update as well.",
      "feat.tires.title": "Tires",
      "feat.tires.text": "A record for the tires fitted, with fitting date, pressure, and distance ridden.",
      "feat.expenses.title": "Expenses",
      "feat.expenses.text": "Date, amount, description, and type of each expense: parts, maintenance, accessories, clothing, insurance, or other.",
      "feat.stats.title": "Statistics",
      "feat.stats.text": "Total expenses, breakdown by type, and trend over time, plus distance ridden. For e-bikes you can track range and consumption, charging statistics, and estimated equivalent battery cycles.",
      "feat.export.title": "Data export",
      "feat.export.text": "Export your bicycle data to one Excel file, choosing the bicycles and categories to include. Information is arranged across multiple sheets with headers and filters. You can also export expenses and tires to CSV or keep a structured XML archive. Save or share exported files directly. Excel, CSV, and XML files cannot restore data in the app.",
      "feat.photos.title": "Photos",
      "feat.photos.text": "A photo of the bicycle and images linked to the information kept in the app, including in the workshop.",
      "feat.backup.title": "Backup and restore",
      "feat.backup.text": "You create the copy and choose which data to include. Restore loads a backup you already saved: that is how data comes back into the app. The license is not included in the file.",
      "gallery.eyebrow": "Screens",
      "gallery.title": "Gallery",
      "gallery.lead": "Original My Bike Garage screens, from the bicycle card to the Excel export.",
      "gallery.empty": "The app screens have not been published on this page yet.",
      "gallery.prev": "Previous screenshot",
      "gallery.next": "Next screenshot",
      "gallery.track": "My Bike Garage screenshots",
      "gallery.count": "Image {n} of {total}",
      "license.eyebrow": "License",
      "license.title": "A trial, then a single payment",
      "license.lead": "No subscription. After the trial, access continues with a permanent license.",
      "license.trial.title": "Free trial",
      "license.trial.price": "7 days",
      "license.trial.text": "7 days from activation. It keeps running even if you do not use the app, and it cannot be renewed. When it ends, you need to buy the permanent license to keep using the app.",
      "license.full.title": "Permanent license",
      "license.full.price": "€4.99",
      "license.full.text": "Price in Italy, paid once. It unlocks the app with no time limit and no renewal. The store shows the price on your account before you confirm.",
      "license.callout": "Android and iPhone purchases are separate. A license bought on Google Play does not unlock the app on iPhone, and a license bought on the App Store does not unlock the app on Android.",
      "faq.eyebrow": "Questions",
      "faq.title": "Before you install it",
      "faq.offline.q": "Can I use it offline?",
      "faq.offline.a": "Bicycle data stays on the device, and you do not need a Hope & Trust account. A connection is needed to update exchange rates between the euro, the dollar, and the pound, to buy or restore the license in the store, to connect Training Camp and import kilometers, and to update the Support catalog.",
      "faq.backup.q": "How do backup and restore work?",
      "faq.backup.a": "You start the backup. You choose which categories to include: settings, bicycles, photos, maintenance, expenses, tires, workshop, and other data you entered. You can keep backups locally and connect a cloud folder already on the phone. Hope & Trust does not keep these files on its own server. From the restore screen you load a copy you already saved. The license is not copied into the file.",
      "faq.trial.q": "How long is the trial?",
      "faq.trial.a": "The trial lasts 7 days from activation and expires even if you do not use the app during that time. When it ends it cannot be renewed: to keep using the app you need to buy the permanent license.",
      "faq.sub.q": "Is the purchase a subscription?",
      "faq.sub.a": "No. It is a one-time payment. In Italy the permanent license costs €4.99. There is no recurring fee. The price the store shows before you confirm is the one that applies to your account.",
      "faq.move.q": "Can I move the data to another phone?",
      "faq.move.a": "You move the data by creating a backup and restoring it on the other device. The license is not inside that file. On the new phone, with the same store account, use “Restore purchase”. A Google Play purchase is valid for Android; an App Store purchase is valid for iPhone. They do not transfer from one store to the other.",
      "download.eyebrow": "Download",
      "download.title": "Install My Bike Garage",
      "download.note": "Choose the store for your phone.",
      "social.title": "Follow us on social media",
      "footer.role": "Publisher of My Bike Garage.",
      "footer.privacy": "Privacy Policy",
      "lightbox.label": "Enlarged screenshot",
      "lightbox.close": "Close",
      "shots.garage": "Garage screen: Raymon Trailray 150, e-bike on the road, Purchase tile with a paperclip, and mileage 662 km",
      "shots.riepilogo": "Summary screen: expense chart by category, total €440.78, and distance ridden 662 km",
      "shots.officina": "Workshop screen: scheduled maintenance, services, torque settings, faults, and favorite products",
      "shots.spese": "Expenses screen: SPD pedals, latex syringe, sealant, and other items with date and amount",
      "shots.tecnica": "Technical screen: tires, suspension, components, motor and battery, bike fit, and trail setups",
      "shots.pneumatici": "Tires screen: two Schwalbe tires in use, with fitting date, pressure, and 662 km ridden",
      "shots.sospensioni": "Suspension screen: fork and shock in use, with settings, a note, and distance ridden",
      "shots.motore": "Motor and battery screen: specifications, range, charge cycles, and service",
      "shots.autonomia": "Range screen: a closed 144 km cycle, battery from 100% to 9%, and a recorded charge",
      "shots.ricariche": "Charge cycles screen: estimated equivalent cycles, recorded charges, energy, last charge, and average",
      "shots.manutenzioni": "Scheduled maintenance screen: service and chain, with a mileage interval and status In order",
      "shots.excel": "Excel export screen: choice of bicycles and categories, with the Export button"
    },
    de: {
      "meta.title": "My Bike Garage | Hope & Trust",
      "meta.description": "App von Hope & Trust für Android und iPhone. Organisiere Garage, Technik, Werkstatt, Ausgaben und Dokumente deiner Fahrräder, mit vollständigem Excel-Export.",
      "meta.og": "Alle Informationen zu deinen Fahrrädern an einem Ort. App für Android und iPhone, mit Dauerlizenz und ohne Abonnement.",
      "meta.twitter": "Garage, Technik, Werkstatt, Ausgaben, Reichweite und Ladezyklen deiner Fahrräder, mit Excel-Export.",
      "meta.jsonld": "Organisiere die Informationen zu deinen Fahrrädern an einem Ort: Garage, Technik, Werkstatt, Ausgaben, Dokumente und Exporte.",
      "meta.offer": "Dauerlizenz, einmalige Zahlung, Preis in Italien. Käufe bei Google Play und im App Store sind getrennt.",
      "a11y.skip": "Zum Inhalt springen",
      "a11y.newTab": " (öffnet sich in einem neuen Tab)",
      "a11y.facebook": "Facebook von My Bike Garage (öffnet sich in einem neuen Tab)",
      "a11y.instagram": "Instagram von My Bike Garage (öffnet sich in einem neuen Tab)",
      "nav.aria": "Abschnitte der Seite",
      "nav.open": "Menü öffnen",
      "nav.close": "Menü schließen",
      "nav.benefits": "Vorteile",
      "nav.features": "Funktionen",
      "nav.gallery": "Galerie",
      "nav.license": "Lizenz",
      "nav.faq": "Fragen",
      "nav.download": "Download",
      "lang.choose": "Sprache",
      "hero.eyebrow": "Für Android und iPhone",
      "hero.lead": "Alle Informationen zu deinen Fahrrädern, an einem Ort geordnet: Garage, Technik, Werkstatt, Ausgaben, Dokumente und Exporte.",
      "hero.byline": "Eine App von Hope & Trust.",
      "hero.note": "Kostenlose Testphase von 7 Tagen ab Aktivierung: sie läuft weiter, auch wenn du die App nicht nutzt, und sie ist nicht verlängerbar. Danach eine Dauerlizenz, ohne Abonnement.",
      "store.googleAlt": "Jetzt bei Google Play",
      "store.appleAlt": "Laden im App Store",
      "why.eyebrow": "Warum sie nutzen",
      "why.title": "Die Garage deiner Fahrräder, auf dem Telefon",
      "why.lead": "My Bike Garage bringt in einer App zusammen, was sonst auf Zetteln, in Notizen und im Gedächtnis verteilt bleibt: das Datenblatt jedes Fahrrads und die Arbeit, die du daran machst.",
      "why.place.title": "Ein einziger Ort",
      "why.place.text": "Marke, Modell, Kilometer, Arbeiten, Reifen, Ausgaben, Notizen und Fotos bleiben zusammen, Fahrrad für Fahrrad.",
      "why.device.title": "Daten auf dem Gerät",
      "why.device.text": "Die Informationen bleiben auf dem Telefon. Du brauchst kein Hope & Trust-Konto, um die App zu nutzen.",
      "why.backup.title": "Eine Kopie, wenn du sie brauchst",
      "why.backup.text": "Du kannst ein Backup erstellen und wiederherstellen. Die Datei behältst du: Hope & Trust speichert sie nicht auf einem eigenen Server.",
      "feat.eyebrow": "Was du tun kannst",
      "feat.title": "Die Funktionen der App",
      "feat.lead": "Jeder Punkt unten ist ein Teil von My Bike Garage.",
      "feat.garage.title": "Garage",
      "feat.garage.text": "Mehrere Fahrräder in derselben Liste, mit Typ, Status, Gewicht, Laufrädern, Kauf und Kilometerstand. Du kannst den Kilometerzähler aktualisieren und den Verlauf der Ablesungen einsehen. Wenn eine Rechnung angehängt ist, ist das Feld Kauf hervorgehoben, zeigt eine Büroklammer und öffnet sie. Ohne Rechnung bleibt es neutral und lässt sich nicht öffnen. Eingegebene Notizen sind in der Vorschau der Karte sichtbar.",
      "feat.maint.title": "Wartungen",
      "feat.maint.text": "Einmalige oder wiederkehrende geplante Wartungen nach Zeit, Kilometern, Nutzungsstunden oder Höhenmetern. Vorwarnungen und Erinnerungen helfen bei der Einhaltung; erledigte Wartungen bleiben im Verlauf.",
      "feat.workshop.title": "Werkstatt",
      "feat.workshop.text": "Technik verfolgt Laufleistung, Einbau, Ausbau, Austausch und Wiedereinbau von Komponenten, mit Verlauf und Übertragung zwischen Fahrrädern. Dazu kommen Fahrwerkseinstellungen, Biomechanik und streckenspezifische Setups. Die Werkstatt verwaltet Inspektionen, Anzugsdrehmomente, Defekte und bevorzugte Produkte. Unter Support findest du die Kontakte der Marken im Katalog, wählst das Land und siehst, wann der Support über den Händler läuft.",
      "feat.distance.title": "Kilometerstände",
      "feat.distance.text": "Du aktualisierst den Kilometerzähler und siehst den Verlauf der Ablesungen. Die Kilometer trägst du von Hand ein oder, wenn du Training Camp verbindest, importierst du sie aus den Ausfahrten: die Verbindung ist optional. Wenn du den Kilometerstand aktualisierst, aktualisieren sich auch die Laufleistungen von Reifen und Komponenten.",
      "feat.tires.title": "Reifen",
      "feat.tires.text": "Ein Eintrag für die montierten Reifen, mit Montagedatum, Druck und zurückgelegter Strecke.",
      "feat.expenses.title": "Ausgaben",
      "feat.expenses.text": "Datum, Betrag, Beschreibung und Art jeder Ausgabe: Ersatzteile, Wartung, Zubehör, Kleidung, Versicherung oder anderes.",
      "feat.stats.title": "Statistiken",
      "feat.stats.text": "Ausgaben insgesamt, Aufteilung nach Art und Verlauf über die Zeit, plus zurückgelegte Strecke. Bei E-Bikes verfolgst du Reichweite und Verbrauch, Ladestatistiken und geschätzte äquivalente Akkuzyklen.",
      "feat.export.title": "Datenexport",
      "feat.export.text": "Exportiere deine Fahrraddaten in eine Excel-Datei und wähle Fahrräder und Kategorien aus. Die Informationen sind auf mehrere Blätter mit Überschriften und Filtern verteilt. Ausgaben und Reifen lassen sich auch als CSV exportieren; XML dient als strukturiertes Archiv. Speichere oder teile die Dateien direkt. Excel-, CSV- und XML-Dateien können keine Daten in der App wiederherstellen.",
      "feat.photos.title": "Fotos",
      "feat.photos.text": "Ein Foto des Fahrrads und Bilder zu den Informationen in der App, auch in der Werkstatt.",
      "feat.backup.title": "Backup und Wiederherstellen",
      "feat.backup.text": "Du erstellst die Kopie und wählst, welche Daten enthalten sind. Beim Wiederherstellen lädst du ein bereits gespeichertes Backup: so kommen die Daten zurück in die App. Die Lizenz ist nicht in der Datei.",
      "gallery.eyebrow": "Bildschirme",
      "gallery.title": "Galerie",
      "gallery.lead": "Originalbildschirme von My Bike Garage, von der Fahrradkarte bis zum Excel-Export.",
      "gallery.empty": "Die Bildschirme der App wurden auf dieser Seite noch nicht veröffentlicht.",
      "gallery.prev": "Vorheriger Screenshot",
      "gallery.next": "Nächster Screenshot",
      "gallery.track": "Screenshots von My Bike Garage",
      "gallery.count": "Bild {n} von {total}",
      "license.eyebrow": "Lizenz",
      "license.title": "Testphase, dann eine einzige Zahlung",
      "license.lead": "Kein Abonnement. Nach der Testphase geht der Zugang mit einer Dauerlizenz weiter.",
      "license.trial.title": "Kostenlose Testphase",
      "license.trial.price": "7 Tage",
      "license.trial.text": "7 Tage ab Aktivierung. Sie läuft weiter, auch wenn du die App nicht nutzt, und sie kann nicht verlängert werden. Danach musst du die Dauerlizenz kaufen, um die App weiter zu nutzen.",
      "license.full.title": "Dauerlizenz",
      "license.full.price": "4,99 €",
      "license.full.text": "Preis in Italien, einmalig. Schaltet die App ohne Zeitlimit und ohne Verlängerung frei. Der Store zeigt den Preis in deinem Konto vor der Bestätigung.",
      "license.callout": "Käufe für Android und iPhone sind getrennt. Eine bei Google Play gekaufte Lizenz schaltet die App auf dem iPhone nicht frei, und eine im App Store gekaufte Lizenz schaltet die App auf Android nicht frei.",
      "faq.eyebrow": "Fragen",
      "faq.title": "Bevor du sie installierst",
      "faq.offline.q": "Kann ich sie ohne Verbindung nutzen?",
      "faq.offline.a": "Die Fahrraddaten bleiben auf dem Gerät, und du brauchst kein Hope & Trust-Konto. Eine Verbindung brauchst du, um die Wechselkurse zwischen Euro, Dollar und Pfund zu aktualisieren, um die Lizenz im Store zu kaufen oder wiederherzustellen, um Training Camp zu verbinden und die Kilometer zu importieren, und um den Support-Katalog zu aktualisieren.",
      "faq.backup.q": "Wie funktionieren Backup und Wiederherstellen?",
      "faq.backup.a": "Das Backup startest du selbst. Du wählst, welche Kategorien enthalten sind: Einstellungen, Fahrräder, Fotos, Wartungen, Ausgaben, Reifen, Werkstatt und andere eingegebene Daten. Du kannst Backups lokal behalten und einen Cloud-Ordner verbinden, der schon auf dem Telefon ist. Hope & Trust bewahrt diese Dateien nicht auf einem eigenen Server auf. Auf dem Bildschirm zum Wiederherstellen lädst du eine bereits gespeicherte Kopie. Die Lizenz wird nicht in die Datei kopiert.",
      "faq.trial.q": "Wie lange dauert die Testphase?",
      "faq.trial.a": "Die Testphase dauert 7 Tage ab Aktivierung und endet auch dann, wenn du die App in dieser Zeit nicht nutzt. Danach kann sie nicht verlängert werden: um die App weiter zu nutzen, musst du die Dauerlizenz kaufen.",
      "faq.sub.q": "Ist der Kauf ein Abonnement?",
      "faq.sub.a": "Nein. Es ist eine einmalige Zahlung. In Italien kostet die Dauerlizenz 4,99 €. Es gibt keine wiederkehrende Gebühr. Der Preis, den der Store vor der Bestätigung zeigt, gilt für dein Konto.",
      "faq.move.q": "Kann ich die Daten auf ein anderes Telefon übertragen?",
      "faq.move.a": "Die Daten überträgst du, indem du ein Backup erstellst und es auf dem anderen Gerät wiederherstellst. Die Lizenz steckt nicht in dieser Datei. Verwende auf dem neuen Telefon mit demselben Store-Konto „Kauf wiederherstellen“. Ein Google-Play-Kauf gilt für Android, ein App-Store-Kauf für das iPhone. Sie lassen sich nicht von einem Store auf den anderen übertragen.",
      "download.eyebrow": "Download",
      "download.title": "My Bike Garage installieren",
      "download.note": "Wähle den Store deines Telefons.",
      "social.title": "Folge uns auch in den sozialen Medien",
      "footer.role": "Herausgeber von My Bike Garage.",
      "footer.privacy": "Datenschutzerklärung",
      "lightbox.label": "Vergrößerter Screenshot",
      "lightbox.close": "Schließen",
      "shots.garage": "Bildschirm Garage: Raymon Trailray 150, E-Bike unterwegs, Kauf-Feld mit Büroklammer und Kilometerstand 662 km",
      "shots.riepilogo": "Bildschirm Übersicht: Ausgabendiagramm nach Kategorie, insgesamt 440,78 Euro und 662 km zurückgelegte Strecke",
      "shots.officina": "Bildschirm Werkstatt: geplante Wartungen, Inspektionen, Anzugsdrehmomente, Defekte und bevorzugte Produkte",
      "shots.spese": "Bildschirm Ausgaben: SPD-Pedale, Latexspritze, Dichtmittel und weitere Einträge mit Datum und Betrag",
      "shots.tecnica": "Bildschirm Technik: Reifen, Federung, Komponenten, Motor und Akku, Biomechanik und Strecken-Setups",
      "shots.pneumatici": "Bildschirm Reifen: zwei Schwalbe-Reifen in Gebrauch, mit Montagedatum, Druck und 662 km Laufleistung",
      "shots.sospensioni": "Bildschirm Federung: Gabel und Dämpfer in Gebrauch, mit Einstellungen, Notiz und zurückgelegter Strecke",
      "shots.motore": "Bildschirm Motor und Akku: Daten, Reichweite, Ladezyklen und Arbeiten",
      "shots.autonomia": "Bildschirm Reichweite: geschlossener Zyklus über 144 km, Akku von 100 % auf 9 % und gespeicherte Ladung",
      "shots.ricariche": "Bildschirm Ladezyklen: geschätzte äquivalente Zyklen, gespeicherte Ladungen, Energie, letzte Ladung und Mittelwert",
      "shots.manutenzioni": "Bildschirm Geplante Wartungen: Inspektion und Kette, mit Kilometerintervall und Status In Ordnung",
      "shots.excel": "Bildschirm Excel-Export: Auswahl der Fahrräder und Kategorien, mit der Schaltfläche Exportieren"
    },
    es: {
      "meta.title": "My Bike Garage | Hope & Trust",
      "meta.description": "App de Hope & Trust para Android y iPhone. Organiza garaje, técnica, taller, gastos y documentos de tus bicicletas, con exportación Excel completa.",
      "meta.og": "Toda la información de tus bicicletas en un solo lugar. App para Android y iPhone, con licencia permanente y sin suscripción.",
      "meta.twitter": "Garaje, técnica, taller, gastos, autonomía y recargas de tus bicicletas, con exportación Excel.",
      "meta.jsonld": "Organiza en un solo lugar la información de tus bicicletas: garaje, técnica, taller, gastos, documentos y exportaciones.",
      "meta.offer": "Licencia permanente, pago único, precio en Italia. Las compras en Google Play y en el App Store son independientes.",
      "a11y.skip": "Ir al contenido",
      "a11y.newTab": " (se abre en una pestaña nueva)",
      "a11y.facebook": "Facebook de My Bike Garage (se abre en una pestaña nueva)",
      "a11y.instagram": "Instagram de My Bike Garage (se abre en una pestaña nueva)",
      "nav.aria": "Secciones de la página",
      "nav.open": "Abrir el menú",
      "nav.close": "Cerrar el menú",
      "nav.benefits": "Ventajas",
      "nav.features": "Funciones",
      "nav.gallery": "Galería",
      "nav.license": "Licencia",
      "nav.faq": "Preguntas",
      "nav.download": "Descargar",
      "lang.choose": "Idioma",
      "hero.eyebrow": "Para Android y iPhone",
      "hero.lead": "Toda la información de tus bicicletas, organizada en un solo lugar: garaje, técnica, taller, gastos, documentos y exportaciones.",
      "hero.byline": "Una aplicación de Hope & Trust.",
      "hero.note": "Prueba gratuita de 7 días desde la activación: sigue corriendo aunque no uses la app y no se puede renovar. Después, licencia permanente, sin suscripción.",
      "store.googleAlt": "Disponible en Google Play",
      "store.appleAlt": "Consíguela en el App Store",
      "why.eyebrow": "Por qué usarla",
      "why.title": "El garaje de tus bicis, en el teléfono",
      "why.lead": "My Bike Garage reúne en una sola app lo que suele quedar repartido entre hojas, notas y memoria: la ficha de cada bicicleta y el trabajo que haces en ella.",
      "why.place.title": "Un solo lugar",
      "why.place.text": "Marca, modelo, kilómetros, intervenciones, neumáticos, gastos, notas y fotografías están juntos, bici por bici.",
      "why.device.title": "Datos en el dispositivo",
      "why.device.text": "La información permanece en el teléfono. No necesitas una cuenta de Hope & Trust para usar la app.",
      "why.backup.title": "Una copia cuando hace falta",
      "why.backup.text": "Puedes crear una copia de seguridad y restaurarla. El archivo lo guardas tú: Hope & Trust no lo conserva en un servidor propio.",
      "feat.eyebrow": "Qué puedes hacer",
      "feat.title": "Las funciones de la app",
      "feat.lead": "Cada punto de abajo es una parte de My Bike Garage.",
      "feat.garage.title": "Garaje",
      "feat.garage.text": "Varias bicicletas en la misma lista, con tipo, estado, peso, ruedas, compra y kilometraje. Puedes actualizar el cuentakilómetros y consultar el historial de lecturas. Si hay una factura, el recuadro Compra está resaltado, muestra el clip y la abre. Sin factura queda neutro y no se pulsa. Las notas escritas se ven en la vista previa de la ficha.",
      "feat.maint.title": "Mantenimientos",
      "feat.maint.text": "Mantenimientos programados únicos o recurrentes, con vencimientos por tiempo, kilómetros, horas de uso o desnivel. Los avisos previos y recordatorios ayudan a cumplirlos; los mantenimientos realizados quedan en el historial.",
      "feat.workshop.title": "Taller",
      "feat.workshop.text": "Técnica controla kilometraje, montaje, desmontaje, sustitución y reinstalación de componentes, con historial y transferencias entre bicicletas. También incluye configuraciones de suspensión, biomecánica y ajustes específicos para los trazados. Taller gestiona revisiones, pares de apriete, averías y productos favoritos. En Asistencia encuentras los contactos de las marcas del catálogo, eliges el país y ves cuándo la asistencia pasa por el distribuidor.",
      "feat.distance.title": "Kilometrajes",
      "feat.distance.text": "Actualizas el cuentakilómetros y consultas el historial de lecturas. Los kilómetros se anotan a mano o, si conectas Training Camp, se importan de las salidas: la conexión es opcional. Cuando actualizas el kilometraje, también se actualizan los recorridos de neumáticos y componentes.",
      "feat.tires.title": "Neumáticos",
      "feat.tires.text": "Una ficha de las cubiertas montadas, con fecha de montaje, presión y distancia recorrida.",
      "feat.expenses.title": "Gastos",
      "feat.expenses.text": "Fecha, importe, descripción y tipo de cada gasto: recambios, mantenimiento, accesorios, ropa, seguro u otro.",
      "feat.stats.title": "Estadísticas",
      "feat.stats.text": "Total de gastos, desglose por tipo y evolución en el tiempo, más la distancia recorrida. En las e-bikes controlas autonomía y consumo, estadísticas de recarga y ciclos equivalentes estimados de la batería.",
      "feat.export.title": "Exportación de datos",
      "feat.export.text": "Exporta los datos de tus bicicletas en un único archivo Excel, eligiendo bicicletas y categorías. La información se organiza en varias hojas, con encabezados y filtros. También puedes exportar gastos y neumáticos a CSV o conservar un archivo XML estructurado. Guarda o comparte directamente los archivos exportados. Excel, CSV y XML no sirven para restaurar datos en la app.",
      "feat.photos.title": "Fotografías",
      "feat.photos.text": "Una foto de la bicicleta e imágenes asociadas a la información de la app, también en el taller.",
      "feat.backup.title": "Copia de seguridad y restauración",
      "feat.backup.text": "Tú creas la copia y eliges qué datos incluir. Desde la restauración cargas una copia ya guardada: así vuelven los datos a la app. La licencia no entra en el archivo.",
      "gallery.eyebrow": "Pantallas",
      "gallery.title": "Galería",
      "gallery.lead": "Pantallas originales de My Bike Garage, de la ficha de la bici a la exportación Excel.",
      "gallery.empty": "Las pantallas de la app todavía no se han publicado en esta página.",
      "gallery.prev": "Captura anterior",
      "gallery.next": "Captura siguiente",
      "gallery.track": "Capturas de My Bike Garage",
      "gallery.count": "Imagen {n} de {total}",
      "license.eyebrow": "Licencia",
      "license.title": "Prueba y después un solo pago",
      "license.lead": "Sin suscripción. Después de la prueba, el acceso continúa con una licencia permanente.",
      "license.trial.title": "Prueba gratuita",
      "license.trial.price": "7 días",
      "license.trial.text": "7 días desde la activación. Sigue corriendo aunque no uses la app y no se puede renovar. Al terminar, para seguir usando la app hay que comprar la licencia permanente.",
      "license.full.title": "Licencia permanente",
      "license.full.price": "4,99 €",
      "license.full.text": "Precio en Italia, una sola vez. Desbloquea la app sin límite de tiempo y sin renovación. La tienda muestra el precio de tu cuenta antes de la confirmación.",
      "license.callout": "Las compras de Android y de iPhone son independientes. Una licencia comprada en Google Play no desbloquea la app en el iPhone, y una licencia comprada en el App Store no desbloquea la app en Android.",
      "faq.eyebrow": "Preguntas",
      "faq.title": "Antes de instalarla",
      "faq.offline.q": "¿Se puede usar sin conexión?",
      "faq.offline.a": "Los datos de las bicicletas permanecen en el dispositivo y no hace falta una cuenta de Hope & Trust. La conexión hace falta para actualizar los tipos de cambio entre euro, dólar y libra, para comprar o restaurar la licencia en la tienda, para conectar Training Camp e importar los kilómetros, y para actualizar el catálogo de Asistencia.",
      "faq.backup.q": "¿Cómo funcionan la copia de seguridad y la restauración?",
      "faq.backup.a": "La copia de seguridad la inicias tú. Eliges qué categorías incluir: ajustes, bicicletas, fotografías, mantenimientos, gastos, neumáticos, taller y otros datos introducidos. Puedes guardar las copias en local y conectar una carpeta en la nube que ya esté en el teléfono. Hope & Trust no conserva estos archivos en un servidor propio. Desde la pantalla de restauración cargas una copia ya guardada. La licencia no se copia en el archivo.",
      "faq.trial.q": "¿Cuánto dura la prueba?",
      "faq.trial.a": "La prueba dura 7 días desde la activación y caduca aunque no uses la app durante ese periodo. Al terminar no se puede renovar: para seguir usando la app hay que comprar la licencia permanente.",
      "faq.sub.q": "¿La compra es una suscripción?",
      "faq.sub.a": "No. Es un pago único. En Italia la licencia permanente cuesta 4,99 €. No hay una cuota periódica. El precio que la tienda muestra antes de la confirmación es el válido para tu cuenta.",
      "faq.move.q": "¿Puedo pasar los datos a otro teléfono?",
      "faq.move.a": "Los datos se transfieren creando una copia de seguridad y restaurándola en el otro dispositivo. La licencia no está dentro de ese archivo. En el teléfono nuevo, con la misma cuenta de la tienda, usa «Restaurar compra». Una compra de Google Play vale para Android; una compra del App Store vale para iPhone. No se transfieren de una tienda a la otra.",
      "download.eyebrow": "Descarga",
      "download.title": "Instala My Bike Garage",
      "download.note": "Elige la tienda de tu teléfono.",
      "social.title": "Síguenos también en las redes",
      "footer.role": "Editor de My Bike Garage.",
      "footer.privacy": "Política de privacidad",
      "lightbox.label": "Captura ampliada",
      "lightbox.close": "Cerrar",
      "shots.garage": "Pantalla Garaje: Raymon Trailray 150, e-bike en ruta, recuadro Compra con clip y kilometraje 662 km",
      "shots.riepilogo": "Pantalla Resumen: gráfico de gastos por categoría, total de 440,78 euros y distancia recorrida de 662 km",
      "shots.officina": "Pantalla Taller: mantenimientos programados, revisiones, pares de apriete, averías y productos favoritos",
      "shots.spese": "Pantalla Gastos: pedales SPD, jeringa de látex, líquido antipinchazos y otras entradas con fecha e importe",
      "shots.tecnica": "Pantalla Técnica: neumáticos, suspensiones, componentes, motor y batería, biomecánica y ajustes de trazado",
      "shots.pneumatici": "Pantalla Neumáticos: dos cubiertas Schwalbe en uso, con fecha de montaje, presión y 662 km recorridos",
      "shots.sospensioni": "Pantalla Suspensiones: horquilla y amortiguador en uso, con ajustes, nota y distancia recorrida",
      "shots.motore": "Pantalla Motor y batería: especificaciones, autonomía, ciclos de carga e intervenciones",
      "shots.autonomia": "Pantalla Autonomía: ciclo cerrado de 144 km, batería del 100 % al 9 % y carga registrada",
      "shots.ricariche": "Pantalla Ciclos de carga: ciclos equivalentes estimados, cargas registradas, energía, última carga y media",
      "shots.manutenzioni": "Pantalla Mantenimientos programados: revisión y cadena, con intervalo de kilómetros y estado En regla",
      "shots.excel": "Pantalla Exportación Excel: elección de bicicletas y categorías, con el botón Exportar"
    },
    fr: {
      "meta.title": "My Bike Garage | Hope & Trust",
      "meta.description": "Application Hope & Trust pour Android et iPhone. Organisez garage, technique, atelier, dépenses et documents de vos vélos, avec un export Excel complet.",
      "meta.og": "Toutes les informations de vos vélos au même endroit. Application pour Android et iPhone, avec une licence permanente et sans abonnement.",
      "meta.twitter": "Garage, technique, atelier, dépenses, autonomie et recharges de vos vélos, avec export Excel.",
      "meta.jsonld": "Organisez au même endroit les informations de vos vélos : garage, technique, atelier, dépenses, documents et exports.",
      "meta.offer": "Licence permanente, paiement unique, prix en Italie. Les achats sur Google Play et sur l’App Store sont distincts.",
      "a11y.skip": "Aller au contenu",
      "a11y.newTab": " (s’ouvre dans un nouvel onglet)",
      "a11y.facebook": "Facebook de My Bike Garage (s’ouvre dans un nouvel onglet)",
      "a11y.instagram": "Instagram de My Bike Garage (s’ouvre dans un nouvel onglet)",
      "nav.aria": "Sections de la page",
      "nav.open": "Ouvrir le menu",
      "nav.close": "Fermer le menu",
      "nav.benefits": "Avantages",
      "nav.features": "Fonctions",
      "nav.gallery": "Galerie",
      "nav.license": "Licence",
      "nav.faq": "Questions",
      "nav.download": "Télécharger",
      "lang.choose": "Langue",
      "hero.eyebrow": "Pour Android et iPhone",
      "hero.lead": "Toutes les informations de vos vélos, rangées au même endroit : garage, technique, atelier, dépenses, documents et exports.",
      "hero.byline": "Une application de Hope & Trust.",
      "hero.note": "Essai gratuit de 7 jours à partir de l’activation : il continue même si vous n’utilisez pas l’app, et il n’est pas renouvelable. Ensuite, une licence permanente, sans abonnement.",
      "store.googleAlt": "Disponible sur Google Play",
      "store.appleAlt": "Télécharger dans l’App Store",
      "why.eyebrow": "Pourquoi l’utiliser",
      "why.title": "Le garage de vos vélos, sur le téléphone",
      "why.lead": "My Bike Garage réunit dans une seule app ce qui reste d’habitude éparpillé entre feuilles, notes et mémoire : la fiche de chaque vélo et le travail que vous y faites.",
      "why.place.title": "Un seul endroit",
      "why.place.text": "Marque, modèle, kilomètres, interventions, pneus, dépenses, notes et photos restent ensemble, vélo par vélo.",
      "why.device.title": "Données sur l’appareil",
      "why.device.text": "Les informations restent sur le téléphone. Vous n’avez pas besoin d’un compte Hope & Trust pour utiliser l’app.",
      "why.backup.title": "Une copie quand il le faut",
      "why.backup.text": "Vous pouvez créer une sauvegarde et la restaurer. Vous conservez le fichier : Hope & Trust ne le garde pas sur un serveur qui lui appartient.",
      "feat.eyebrow": "Ce que vous pouvez faire",
      "feat.title": "Les fonctions de l’app",
      "feat.lead": "Chaque entrée ci-dessous fait partie de My Bike Garage.",
      "feat.garage.title": "Garage",
      "feat.garage.text": "Plusieurs vélos dans la même liste, avec type, état, poids, roues, achat et kilométrage. Vous pouvez mettre à jour le compteur et consulter l’historique des relevés. S’il y a une facture, le cadre Achat est mis en évidence, montre le trombone et l’ouvre. Sans facture, il reste neutre et ne s’ouvre pas. Les notes saisies se voient dans l’aperçu de la fiche.",
      "feat.maint.title": "Entretiens",
      "feat.maint.text": "Entretiens programmés ponctuels ou récurrents, avec échéance selon le temps, les kilomètres, les heures d’utilisation ou le dénivelé. Préavis et rappels aident à les respecter ; les entretiens effectués restent dans l’historique.",
      "feat.workshop.title": "Atelier",
      "feat.workshop.text": "Technique suit le kilométrage, le montage, le démontage, le remplacement et la réinstallation des composants, avec historique et transferts entre vélos. Vous y trouvez aussi les configurations de suspension, la biomécanique et les réglages propres aux parcours. Atelier gère révisions, couples de serrage, pannes et produits favoris. Dans Assistance, vous trouvez les contacts des marques du catalogue, vous choisissez le pays et vous voyez quand l’assistance passe par le revendeur.",
      "feat.distance.title": "Kilométrages",
      "feat.distance.text": "Vous mettez à jour le compteur et consultez l’historique des relevés. Les kilomètres se saisissent à la main ou, si vous connectez Training Camp, s’importent depuis les sorties : la connexion est facultative. Quand vous mettez à jour le kilométrage, les distances des pneus et des composants se mettent aussi à jour.",
      "feat.tires.title": "Pneus",
      "feat.tires.text": "Une fiche pour les pneus montés, avec date de montage, pression et distance parcourue.",
      "feat.expenses.title": "Dépenses",
      "feat.expenses.text": "Date, montant, description et type de chaque dépense : pièces, entretien, accessoires, vêtements, assurance ou autre.",
      "feat.stats.title": "Statistiques",
      "feat.stats.text": "Total des dépenses, répartition par type et évolution dans le temps, plus la distance parcourue. Pour les vélos électriques, vous suivez autonomie et consommation, statistiques de recharge et cycles équivalents estimés de la batterie.",
      "feat.export.title": "Exportation des données",
      "feat.export.text": "Exportez les données de vos vélos dans un seul fichier Excel en choisissant vélos et catégories. Les informations sont organisées sur plusieurs feuilles, avec en-têtes et filtres. Exportez aussi dépenses et pneus en CSV ou conservez une archive XML structurée. Enregistrez ou partagez directement les fichiers exportés. Excel, CSV et XML ne permettent pas de restaurer les données dans l’app.",
      "feat.photos.title": "Photos",
      "feat.photos.text": "Une photo du vélo et des images associées aux informations gérées dans l’app, y compris dans l’atelier.",
      "feat.backup.title": "Sauvegarde et restauration",
      "feat.backup.text": "Vous créez la copie et vous choisissez les données à inclure. La restauration recharge une sauvegarde déjà enregistrée : c’est ainsi que les données reviennent dans l’app. La licence n’est pas dans le fichier.",
      "gallery.eyebrow": "Écrans",
      "gallery.title": "Galerie",
      "gallery.lead": "Écrans originaux de My Bike Garage, de la fiche du vélo à l’export Excel.",
      "gallery.empty": "Les écrans de l’app n’ont pas encore été publiés sur cette page.",
      "gallery.prev": "Capture précédente",
      "gallery.next": "Capture suivante",
      "gallery.track": "Captures d’écran de My Bike Garage",
      "gallery.count": "Image {n} sur {total}",
      "license.eyebrow": "Licence",
      "license.title": "Un essai, puis un seul paiement",
      "license.lead": "Pas d’abonnement. Après l’essai, l’accès continue avec une licence permanente.",
      "license.trial.title": "Essai gratuit",
      "license.trial.price": "7 jours",
      "license.trial.text": "7 jours à partir de l’activation. Il continue même si vous n’utilisez pas l’app, et il ne peut pas être renouvelé. À la fin, pour continuer à utiliser l’app, il faut acheter la licence permanente.",
      "license.full.title": "Licence permanente",
      "license.full.price": "4,99 €",
      "license.full.text": "Prix en Italie, une seule fois. Débloque l’app sans limite de durée et sans renouvellement. La boutique affiche le prix de votre compte avant la confirmation.",
      "license.callout": "Les achats Android et iPhone sont distincts. Une licence achetée sur Google Play ne débloque pas l’app sur iPhone, et une licence achetée sur l’App Store ne débloque pas l’app sur Android.",
      "faq.eyebrow": "Questions",
      "faq.title": "Avant de l’installer",
      "faq.offline.q": "Peut-on l’utiliser sans connexion ?",
      "faq.offline.a": "Les données des vélos restent sur l’appareil et vous n’avez pas besoin d’un compte Hope & Trust. Une connexion sert à mettre à jour les taux de change entre l’euro, le dollar et la livre, à acheter ou restaurer la licence dans la boutique, à connecter Training Camp et importer les kilomètres, et à mettre à jour le catalogue Assistance.",
      "faq.backup.q": "Comment fonctionnent la sauvegarde et la restauration ?",
      "faq.backup.a": "C’est vous qui lancez la sauvegarde. Vous choisissez les catégories à inclure : réglages, vélos, photos, entretiens, dépenses, pneus, atelier et autres données saisies. Vous pouvez conserver les sauvegardes en local et connecter un dossier cloud déjà présent sur le téléphone. Hope & Trust ne conserve pas ces fichiers sur un serveur qui lui appartient. Depuis l’écran de restauration, vous rechargez une copie déjà enregistrée. La licence n’est pas copiée dans le fichier.",
      "faq.trial.q": "Combien de temps dure l’essai ?",
      "faq.trial.a": "L’essai dure 7 jours à partir de l’activation et se termine même si vous n’utilisez pas l’app pendant cette période. À la fin, il ne peut pas être renouvelé : pour continuer à utiliser l’app, il faut acheter la licence permanente.",
      "faq.sub.q": "L’achat est-il un abonnement ?",
      "faq.sub.a": "Non. C’est un paiement unique. En Italie, la licence permanente coûte 4,99 €. Il n’y a pas de redevance périodique. Le prix que la boutique affiche avant la confirmation est celui qui vaut pour votre compte.",
      "faq.move.q": "Puis-je transférer les données sur un autre téléphone ?",
      "faq.move.a": "Les données se transfèrent en créant une sauvegarde et en la restaurant sur l’autre appareil. La licence n’est pas dans ce fichier. Sur le nouveau téléphone, avec le même compte de la boutique, utilisez « Restaurer l’achat ». Un achat Google Play vaut pour Android ; un achat App Store vaut pour iPhone. Ils ne passent pas d’une boutique à l’autre.",
      "download.eyebrow": "Téléchargement",
      "download.title": "Installez My Bike Garage",
      "download.note": "Choisissez la boutique de votre téléphone.",
      "social.title": "Suivez-nous aussi sur les réseaux",
      "footer.role": "Éditeur de My Bike Garage.",
      "footer.privacy": "Politique de confidentialité",
      "lightbox.label": "Capture agrandie",
      "lightbox.close": "Fermer",
      "shots.garage": "Écran Garage : Raymon Trailray 150, vélo électrique sur la route, cadre Achat avec trombone et kilométrage 662 km",
      "shots.riepilogo": "Écran Récapitulatif : graphique des dépenses par catégorie, total de 440,78 euros et distance parcourue de 662 km",
      "shots.officina": "Écran Atelier : entretiens programmés, révisions, couples de serrage, pannes et produits favoris",
      "shots.spese": "Écran Dépenses : pédales SPD, seringue à latex, liquide anti-crevaison et autres lignes avec date et montant",
      "shots.tecnica": "Écran Technique : pneus, suspensions, composants, moteur et batterie, biomécanique et réglages de parcours",
      "shots.pneumatici": "Écran Pneus : deux pneus Schwalbe utilisés, avec date de montage, pression et 662 km parcourus",
      "shots.sospensioni": "Écran Suspensions : fourche et amortisseur en usage, avec réglages, note et distance parcourue",
      "shots.motore": "Écran Moteur et batterie : caractéristiques, autonomie, cycles de charge et interventions",
      "shots.autonomia": "Écran Autonomie : cycle fermé de 144 km, batterie de 100 % à 9 % et charge enregistrée",
      "shots.ricariche": "Écran Cycles de charge : cycles équivalents estimés, charges enregistrées, énergie, dernière charge et moyenne",
      "shots.manutenzioni": "Écran Entretiens programmés : révision et chaîne, avec intervalle kilométrique et état En règle",
      "shots.excel": "Écran Export Excel : choix des vélos et des catégories, avec le bouton Exporter"
    },
    pt: {
      "meta.title": "My Bike Garage | Hope & Trust",
      "meta.description": "App da Hope & Trust para Android e iPhone. Organiza garagem, técnica, oficina, despesas e documentos das tuas bicicletas, com exportação Excel completa.",
      "meta.og": "Todas as informações das tuas bicicletas num só lugar. App para Android e iPhone, com licença permanente e sem subscrição.",
      "meta.twitter": "Garagem, técnica, oficina, despesas, autonomia e recargas das tuas bicicletas, com exportação Excel.",
      "meta.jsonld": "Organiza num só lugar as informações das tuas bicicletas: garagem, técnica, oficina, despesas, documentos e exportações.",
      "meta.offer": "Licença permanente, pagamento único, preço em Itália. As compras na Google Play e na App Store são separadas.",
      "a11y.skip": "Ir para o conteúdo",
      "a11y.newTab": " (abre num novo separador)",
      "a11y.facebook": "Facebook do My Bike Garage (abre num novo separador)",
      "a11y.instagram": "Instagram do My Bike Garage (abre num novo separador)",
      "nav.aria": "Secções da página",
      "nav.open": "Abrir o menu",
      "nav.close": "Fechar o menu",
      "nav.benefits": "Vantagens",
      "nav.features": "Funções",
      "nav.gallery": "Galeria",
      "nav.license": "Licença",
      "nav.faq": "Perguntas",
      "nav.download": "Descarregar",
      "lang.choose": "Idioma",
      "hero.eyebrow": "Para Android e iPhone",
      "hero.lead": "Todas as informações das tuas bicicletas, organizadas num só lugar: garagem, técnica, oficina, despesas, documentos e exportações.",
      "hero.byline": "Uma aplicação da Hope & Trust.",
      "hero.note": "Teste gratuito de 7 dias a partir da ativação: continua mesmo que não uses a app e não é renovável. Depois, licença permanente, sem subscrição.",
      "store.googleAlt": "Disponível no Google Play",
      "store.appleAlt": "Descarregar na App Store",
      "why.eyebrow": "Porquê usá-la",
      "why.title": "A garagem das tuas bicicletas, no telefone",
      "why.lead": "O My Bike Garage junta numa só app o que normalmente fica espalhado entre folhas, notas e memória: a ficha de cada bicicleta e o trabalho que lhe fazes.",
      "why.place.title": "Um só lugar",
      "why.place.text": "Marca, modelo, quilómetros, intervenções, pneus, despesas, notas e fotografias ficam juntos, bicicleta a bicicleta.",
      "why.device.title": "Dados no dispositivo",
      "why.device.text": "As informações ficam no telefone. Não precisas de uma conta Hope & Trust para usar a app.",
      "why.backup.title": "Uma cópia quando é precisa",
      "why.backup.text": "Podes criar uma cópia de segurança e restaurá-la. O ficheiro fica contigo: a Hope & Trust não o guarda num servidor próprio.",
      "feat.eyebrow": "O que podes fazer",
      "feat.title": "As funções da app",
      "feat.lead": "Cada ponto abaixo é uma parte do My Bike Garage.",
      "feat.garage.title": "Garagem",
      "feat.garage.text": "Várias bicicletas na mesma lista, com tipo, estado, peso, rodas, compra e quilometragem. Podes atualizar o conta-quilómetros e consultar o histórico das leituras. Se houver uma fatura, o quadro Compra fica realçado, mostra o clipe e abre-a. Sem fatura fica neutro e não se prime. As notas escritas veem-se na antevisão da ficha.",
      "feat.maint.title": "Manutenções",
      "feat.maint.text": "Manutenções programadas únicas ou recorrentes, com prazos por tempo, quilómetros, horas de utilização ou desnível. Avisos prévios e lembretes ajudam a cumpri-las; as manutenções realizadas ficam no histórico.",
      "feat.workshop.title": "Oficina",
      "feat.workshop.text": "Técnica acompanha quilometragem, montagem, desmontagem, substituição e reinstalação de componentes, com histórico e transferências entre bicicletas. Inclui ainda configurações das suspensões, biomecânica e afinações específicas para percursos. Oficina gere revisões, binários de aperto, avarias e produtos favoritos. Em Assistência encontras os contactos das marcas do catálogo, escolhes o país e vês quando a assistência passa pelo revendedor.",
      "feat.distance.title": "Quilometragem",
      "feat.distance.text": "Atualizas o conta-quilómetros e consultas o histórico das leituras. Os quilómetros inserem-se à mão ou, se ligares o Training Camp, importam-se das saídas: a ligação é facultativa. Quando atualizas a quilometragem, atualizam-se também as distâncias de pneus e componentes.",
      "feat.tires.title": "Pneus",
      "feat.tires.text": "Uma ficha dos pneus montados, com data de montagem, pressão e distância percorrida.",
      "feat.expenses.title": "Despesas",
      "feat.expenses.text": "Data, valor, descrição e tipo de cada despesa: peças, manutenção, acessórios, vestuário, seguro ou outro.",
      "feat.stats.title": "Estatísticas",
      "feat.stats.text": "Total de despesas, divisão por tipo e evolução no tempo, mais a distância percorrida. Nas e-bikes acompanhas autonomia e consumo, estatísticas das recargas e ciclos equivalentes estimados da bateria.",
      "feat.export.title": "Exportação de dados",
      "feat.export.text": "Exporta os dados das tuas bicicletas num único ficheiro Excel, escolhendo bicicletas e categorias. As informações ficam organizadas em várias folhas, com cabeçalhos e filtros. Exporta também despesas e pneus para CSV ou conserva um arquivo XML estruturado. Guarda ou partilha diretamente os ficheiros exportados. Excel, CSV e XML não restauram dados na app.",
      "feat.photos.title": "Fotografias",
      "feat.photos.text": "Uma fotografia da bicicleta e imagens associadas às informações geridas na app, também na oficina.",
      "feat.backup.title": "Cópia de segurança e restauro",
      "feat.backup.text": "És tu que crias a cópia e escolhes que dados incluir. No restauro carregas uma cópia já guardada: é assim que os dados voltam à app. A licença não entra no ficheiro.",
      "gallery.eyebrow": "Ecrãs",
      "gallery.title": "Galeria",
      "gallery.lead": "Ecrãs originais do My Bike Garage, da ficha da bicicleta à exportação Excel.",
      "gallery.empty": "Os ecrãs da app ainda não foram publicados nesta página.",
      "gallery.prev": "Captura anterior",
      "gallery.next": "Captura seguinte",
      "gallery.track": "Capturas de ecrã do My Bike Garage",
      "gallery.count": "Imagem {n} de {total}",
      "license.eyebrow": "Licença",
      "license.title": "Teste e depois um só pagamento",
      "license.lead": "Sem subscrição. Depois do teste, o acesso continua com uma licença permanente.",
      "license.trial.title": "Teste gratuito",
      "license.trial.price": "7 dias",
      "license.trial.text": "7 dias a partir da ativação. Continua mesmo que não uses a app e não pode ser renovado. No fim, para continuares a usar a app, é preciso comprar a licença permanente.",
      "license.full.title": "Licença permanente",
      "license.full.price": "4,99 €",
      "license.full.text": "Preço em Itália, uma única vez. Desbloqueia a app sem limite de tempo e sem renovação. A loja mostra o preço da tua conta antes da confirmação.",
      "license.callout": "As compras para Android e iPhone são separadas. Uma licença comprada na Google Play não desbloqueia a app no iPhone, e uma licença comprada na App Store não desbloqueia a app no Android.",
      "faq.eyebrow": "Perguntas",
      "faq.title": "Antes de a instalares",
      "faq.offline.q": "Dá para usar sem ligação?",
      "faq.offline.a": "Os dados das bicicletas ficam no dispositivo e não é precisa uma conta Hope & Trust. É precisa ligação para atualizar as taxas de câmbio entre euro, dólar e libra, para comprar ou restaurar a licença na loja, para ligar o Training Camp e importar os quilómetros, e para atualizar o catálogo de Assistência.",
      "faq.backup.q": "Como funcionam a cópia de segurança e o restauro?",
      "faq.backup.a": "A cópia de segurança és tu que a inicias. Escolhes que categorias incluir: definições, bicicletas, fotografias, manutenções, despesas, pneus, oficina e outros dados introduzidos. Podes guardar as cópias em local e ligar uma pasta na nuvem que já esteja no telefone. A Hope & Trust não guarda estes ficheiros num servidor próprio. No ecrã de restauro carregas uma cópia já guardada. A licença não é copiada para o ficheiro.",
      "faq.trial.q": "Quanto tempo dura o teste?",
      "faq.trial.a": "O teste dura 7 dias a partir da ativação e termina mesmo que não uses a app durante esse período. No fim não pode ser renovado: para continuares a usar a app, é preciso comprar a licença permanente.",
      "faq.sub.q": "A compra é uma subscrição?",
      "faq.sub.a": "Não. É um pagamento único. Em Itália, a licença permanente custa 4,99 €. Não há uma mensalidade. O preço que a loja mostra antes da confirmação é o que vale para a tua conta.",
      "faq.move.q": "Posso passar os dados para outro telefone?",
      "faq.move.a": "Os dados transferem-se criando uma cópia de segurança e restaurando-a no outro dispositivo. A licença não está nesse ficheiro. No telefone novo, com a mesma conta da loja, usa «Restaurar compra». Uma compra na Google Play vale para Android; uma compra na App Store vale para iPhone. Não passam de uma loja para a outra.",
      "download.eyebrow": "Transferência",
      "download.title": "Instala o My Bike Garage",
      "download.note": "Escolhe a loja do teu telefone.",
      "social.title": "Segue-nos também nas redes",
      "footer.role": "Editora do My Bike Garage.",
      "footer.privacy": "Política de privacidade",
      "lightbox.label": "Captura ampliada",
      "lightbox.close": "Fechar",
      "shots.garage": "Ecrã Garagem: Raymon Trailray 150, e-bike em estrada, quadro Compra com clipe e quilometragem 662 km",
      "shots.riepilogo": "Ecrã Resumo: gráfico de despesas por categoria, total de 440,78 euros e distância percorrida de 662 km",
      "shots.officina": "Ecrã Oficina: manutenções programadas, revisões, binários de aperto, avarias e produtos favoritos",
      "shots.spese": "Ecrã Despesas: pedais SPD, seringa de látex, líquido antipunção e outras linhas com data e valor",
      "shots.tecnica": "Ecrã Técnica: pneus, suspensões, componentes, motor e bateria, biomecânica e afinações de percurso",
      "shots.pneumatici": "Ecrã Pneus: dois pneus Schwalbe em uso, com data de montagem, pressão e 662 km percorridos",
      "shots.sospensioni": "Ecrã Suspensões: suspensão dianteira e amortecedor em uso, com afinações, nota e distância percorrida",
      "shots.motore": "Ecrã Motor e bateria: especificações, autonomia, ciclos de carga e intervenções",
      "shots.autonomia": "Ecrã Autonomia: ciclo fechado de 144 km, bateria de 100% a 9% e carga registada",
      "shots.ricariche": "Ecrã Ciclos de carga: ciclos equivalentes estimados, cargas registadas, energia, última carga e média",
      "shots.manutenzioni": "Ecrã Manutenções programadas: revisão e corrente, com intervalo de quilómetros e estado Em ordem",
      "shots.excel": "Ecrã Exportação Excel: escolha das bicicletas e das categorias, com o botão Exportar"
    }
  };

  var current = "en";
  var listeners = [];

  function normalize(value) {
    if (typeof value !== "string") {
      return "";
    }
    var text = value.trim().toLowerCase().replace(/_/g, "-");
    if (!text) {
      return "";
    }
    var primary = text.split("-")[0];
    if (CODES.indexOf(primary) === -1) {
      return "";
    }
    return primary;
  }

  function choose(urlValue, savedValue, browserList) {
    var fromUrl = normalize(urlValue);
    if (fromUrl) {
      return fromUrl;
    }
    var saved = normalize(savedValue);
    if (saved) {
      return saved;
    }
    var list = browserList || [];
    for (var i = 0; i < list.length; i += 1) {
      var code = normalize(list[i]);
      if (code) {
        return code;
      }
    }
    return "en";
  }

  function readSaved() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) || "";
    } catch (error) {
      return "";
    }
  }

  function writeSaved(code) {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
      return true;
    } catch (error) {
      return false;
    }
  }

  function browserLanguages() {
    if (navigator.languages && navigator.languages.length) {
      return Array.prototype.slice.call(navigator.languages);
    }
    if (navigator.language) {
      return [navigator.language];
    }
    return [];
  }

  function t(key) {
    var pack = MESSAGES[current] || MESSAGES.en;
    if (pack[key]) {
      return pack[key];
    }
    return MESSAGES.en[key] || "";
  }

  function shotAlt(src) {
    var path = String(src || "").split("?")[0].split("#")[0];
    var file = path.split("/").pop() || "";
    var name = file.replace(/\.[^.]+$/, "");
    return t("shots." + name);
  }

  function galleryCount(index, total) {
    return t("gallery.count").replace("{n}", String(index)).replace("{total}", String(total));
  }

  function setMeta(attribute, name, value) {
    var node = document.head.querySelector("meta[" + attribute + "=\"" + name + "\"]");
    if (node && value) {
      node.setAttribute("content", value);
    }
  }

  function updateJsonLd() {
    var node = document.getElementById("app-jsonld");
    if (!node) {
      return;
    }
    try {
      var data = JSON.parse(node.textContent);
      data.description = t("meta.jsonld");
      if (data.offers) {
        data.offers.description = t("meta.offer");
      }
      node.textContent = JSON.stringify(data);
    } catch (error) {
      return;
    }
  }

  function updateAlternates() {
    document.querySelectorAll("link[data-alt-lang]").forEach(function (node) {
      node.remove();
    });
    var currentUrl = new URL(window.location.href);
    currentUrl.hash = "";
    CODES.forEach(function (code) {
      var link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = code;
      link.setAttribute("data-alt-lang", code);
      var url = new URL(currentUrl.href);
      url.searchParams.set("lang", code);
      link.href = url.href;
      document.head.appendChild(link);
    });
    var fallback = document.createElement("link");
    fallback.rel = "alternate";
    fallback.hreflang = "x-default";
    fallback.setAttribute("data-alt-lang", "x-default");
    var fallbackUrl = new URL(currentUrl.href);
    fallbackUrl.searchParams.set("lang", "en");
    fallback.href = fallbackUrl.href;
    document.head.appendChild(fallback);
  }

  function writeUrl(code) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", code);
      var next = url.pathname + url.search + url.hash;
      var now = window.location.pathname + window.location.search + window.location.hash;
      if (next !== now && window.history && window.history.replaceState) {
        window.history.replaceState(null, "", next);
      }
    } catch (error) {
      return;
    }
  }

  function apply(code) {
    document.documentElement.lang = code;
    document.title = t("meta.title");
    setMeta("name", "description", t("meta.description"));
    setMeta("property", "og:title", t("meta.title"));
    setMeta("property", "og:description", t("meta.og"));
    setMeta("property", "og:locale", LOCALES[code] || LOCALES.en);
    setMeta("name", "twitter:title", t("meta.title"));
    setMeta("name", "twitter:description", t("meta.twitter"));
    updateJsonLd();
    updateAlternates();

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var value = t(node.getAttribute("data-i18n"));
      if (value) {
        node.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      var value = t(node.getAttribute("data-i18n-aria"));
      if (value) {
        node.setAttribute("aria-label", value);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (node) {
      var value = t(node.getAttribute("data-i18n-alt"));
      if (value) {
        node.alt = value;
      }
    });

    var menuLabel = document.querySelector(".nav-toggle .visually-hidden");
    if (menuLabel) {
      menuLabel.setAttribute("data-open-label", t("nav.open"));
      menuLabel.setAttribute("data-close-label", t("nav.close"));
      var expanded = document.querySelector(".nav-toggle");
      var open = expanded && expanded.getAttribute("aria-expanded") === "true";
      menuLabel.textContent = open ? t("nav.close") : t("nav.open");
    }

    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      var selected = button.getAttribute("data-set-lang") === code;
      button.setAttribute("aria-checked", selected ? "true" : "false");
    });

    var currentLabel = document.querySelector(".lang-current");
    if (currentLabel) {
      currentLabel.textContent = NAMES[code];
      currentLabel.lang = code;
    }
  }

  function notify() {
    listeners.forEach(function (listener) {
      listener(current);
    });
  }

  function setLang(code, manual) {
    var next = normalize(code);
    if (!next) {
      return false;
    }
    current = next;
    apply(next);
    if (manual) {
      writeSaved(next);
      writeUrl(next);
    }
    notify();
    return true;
  }

  function bindSwitcher() {
    var root = document.querySelector(".lang-switch");
    var toggle = document.getElementById("lang-toggle");
    var list = document.getElementById("lang-list");
    if (!root || !toggle || !list) {
      return;
    }

    function options() {
      return Array.prototype.slice.call(list.querySelectorAll("[data-set-lang]"));
    }

    function isOpen() {
      return toggle.getAttribute("aria-expanded") === "true";
    }

    function closeLang(focusToggle) {
      list.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      if (focusToggle) {
        toggle.focus();
      }
    }

    function openLang() {
      document.dispatchEvent(new CustomEvent("mbg-lang-open"));
      list.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      var selected = list.querySelector("[aria-checked='true']") || options()[0];
      if (selected) {
        selected.focus();
      }
    }

    toggle.addEventListener("click", function () {
      if (isOpen()) {
        closeLang(false);
      } else {
        openLang();
      }
    });

    toggle.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!isOpen()) {
          openLang();
        }
        var items = options();
        if (!items.length) {
          return;
        }
        if (event.key === "ArrowUp") {
          items[items.length - 1].focus();
        }
      }
      if (event.key === "Escape" && isOpen()) {
        event.preventDefault();
        closeLang(true);
      }
    });

    function choiceFromEvent(event) {
      var node = event.target;
      if (!node) {
        return null;
      }
      // Safari assegna il click al nodo di testo dentro il pulsante.
      // Quel nodo non ha closest(): la scelta si interrompeva e la pagina restava nella lingua già attiva.
      if (node.nodeType !== 1) {
        node = node.parentElement;
      }
      if (!node || typeof node.closest !== "function") {
        return null;
      }
      return node.closest("[data-set-lang]");
    }

    function selectChoice(choice) {
      if (!choice) {
        return;
      }
      setLang(choice.getAttribute("data-set-lang"), true);
      closeLang(true);
    }

    list.addEventListener("pointerdown", function (event) {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }
      var choice = choiceFromEvent(event);
      if (!choice) {
        return;
      }
      event.preventDefault();
      selectChoice(choice);
    });

    list.addEventListener("click", function (event) {
      selectChoice(choiceFromEvent(event));
    });

    list.addEventListener("keydown", function (event) {
      var items = options();
      var index = items.indexOf(document.activeElement);
      if (event.key === "ArrowDown" && items.length) {
        event.preventDefault();
        items[(index + 1) % items.length].focus();
      }
      if (event.key === "ArrowUp" && items.length) {
        event.preventDefault();
        items[(index - 1 + items.length) % items.length].focus();
      }
      if (event.key === "Home" && items.length) {
        event.preventDefault();
        items[0].focus();
      }
      if (event.key === "End" && items.length) {
        event.preventDefault();
        items[items.length - 1].focus();
      }
      if (event.key === "Escape") {
        event.preventDefault();
        closeLang(true);
      }
      if ((event.key === "Enter" || event.key === " ") && index !== -1) {
        event.preventDefault();
        items[index].click();
      }
    });

    root.addEventListener("focusout", function () {
      window.setTimeout(function () {
        if (!root.contains(document.activeElement)) {
          closeLang(false);
        }
      }, 0);
    });

    document.addEventListener("click", function (event) {
      if (!root.contains(event.target)) {
        closeLang(false);
      }
    });

    document.addEventListener("mbg-nav-open", function () {
      closeLang(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        closeLang(true);
      }
    });
  }

  function start() {
    var params = null;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (error) {
      params = null;
    }
    var urlValue = params ? params.get("lang") : null;
    current = choose(urlValue, readSaved(), browserLanguages());
    if (typeof urlValue === "string" && normalize(urlValue) === current && urlValue.trim().toLowerCase() !== current) {
      writeUrl(current);
    }
    apply(current);
    bindSwitcher();
  }

  window.SiteI18n = {
    codes: CODES,
    names: NAMES,
    messages: MESSAGES,
    choose: choose,
    normalize: normalize,
    t: t,
    shotAlt: shotAlt,
    galleryCount: galleryCount,
    getLang: function () {
      return current;
    },
    setLang: setLang,
    onChange: function (listener) {
      listeners.push(listener);
    },
    start: start
  };

  start();
})();
