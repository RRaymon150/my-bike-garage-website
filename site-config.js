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
      alt: "Schermata Garage: Raymon Trailray 150, E-bike in strada, riquadro Acquisto con graffetta e chilometraggio 829 Km",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/riepilogo.jpg",
      alt: "Schermata Riepilogo: grafico delle spese per categoria e totale 440,78 euro",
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
      alt: "Schermata Officina: assistenza, manutenzioni programmate, tagliandi, coppie di serraggio, guasti e prodotti preferiti",
      width: 552,
      height: 1200
    },
    {
      src: "assets/images/screenshots/pneumatici.jpg",
      alt: "Schermata Pneumatici: due copertoni Schwalbe in uso, con data di montaggio, pressione e percorrenza di 829 Km",
      width: 552,
      height: 1200
    }
  ],
};
