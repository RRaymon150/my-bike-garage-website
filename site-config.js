/*
  Configurazione del sito, da modificare senza toccare il resto della pagina.

  Percorsi delle immagini: relativi, senza slash iniziale.
  Esempio corretto: "assets/images/screenshots/garage.png"
  Così la pagina funziona sia in locale sia su GitHub Pages in una sottocartella.

  appStoreUrl è l'indirizzo ufficiale dell'App Store.
  Deve iniziare con https://, altrimenti il pulsante resta spento.
*/
window.SITE = {
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.hopeandtrust.mybikegarage",
  appStoreUrl: "https://apps.apple.com/it/app/my-bike-garage/id6819202381",
  privacyUrl: "https://rraymon150.github.io/my-bike-garage-privacy/",
  email: "hopeandtrust.dev@gmail.com",
  screenshots: [
    {
      src: "assets/images/screenshots/garage.jpg",
      alt: "Schermata Garage: Raymon Trailray 150, E-bike in strada, riquadro Acquisto con graffetta e chilometraggio 662 Km",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/riepilogo.jpg",
      alt: "Schermata Riepilogo: grafico delle spese per categoria, totale 440,78 euro e distanza percorsa 662 Km",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/spese.jpg",
      alt: "Schermata Spese: pedali SPD, siringa per lattice, liquido antiforatura e altre voci con data e importo",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/tecnica.jpg",
      alt: "Schermata Tecnica: pneumatici, sospensioni, componenti, motore e batteria, biomeccanica e setup tracciati",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/officina.jpg",
      alt: "Schermata Officina: manutenzioni programmate, tagliandi, coppie di serraggio, guasti e prodotti preferiti",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/manutenzioni.jpg",
      alt: "Schermata Manutenzioni programmate: tagliando e catena, con intervallo chilometrico e stato In regola",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/pneumatici.jpg",
      alt: "Schermata Pneumatici: due copertoni Schwalbe in uso, con data di montaggio, pressione e percorrenza di 662 Km",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/sospensioni.jpg",
      alt: "Schermata Sospensioni: forcella e mono in uso, con regolazioni, nota e distanza percorsa",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/motore.jpg",
      alt: "Schermata Motore e batteria: specifiche, autonomia, cicli di ricarica e interventi",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/ricariche.jpg",
      alt: "Schermata Cicli di ricarica: cicli equivalenti stimati, ricariche registrate, energia, ultima ricarica e media",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/autonomia.jpg",
      alt: "Schermata Autonomia: ciclo chiuso da 144 km, batteria dal 100% al 9% e ricarica registrata",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/excel.jpg",
      alt: "Schermata Esportazione Excel: scelta delle biciclette e delle categorie, con il pulsante Esporta",
      width: 552,
      height: 1200
    }
  ],
};
