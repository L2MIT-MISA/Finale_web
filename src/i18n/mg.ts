import type { PartialDict } from "./types";

/* ==================================================================
 * MALAGASY — dikanteny voalohany (BROUILLON À RELIRE par un locuteur
 * natif avant mise en production). Tout est rempli pour que le
 * malagasy ne retombe jamais sur le français ; corrigez librement,
 * section par section. Structure identique à src/i18n/fr.ts.
 * ================================================================== */
export const mg: PartialDict = {
  nav: {
    home: "Fandraisana",
    map: "Hijery ny sari-tany",
    closeMenu: "Akatony ny menu",
    discover: "Fantaro",
    download: "Misintona",
    about: "Mombamomba",
    connect: "Midira",
    account: "Kaontiko",
    signOut: "Hivoaka",
    signingOut: "Mivoaka…",
    chooseLanguage: "Misafidiana fiteny",
    languageMenu: "Fiteny azo isafidianana",
    openMenu: "Sokafy ny menu",
    mobileMenu: "Menu",
  },
  home: {
    "eyebrow": "NY MPITARI-DALANA ANAO ETO MADAGASIKARA",
    "title": "Ny toerana mety.",
    "titleAccent": "Amin’ny fotoana mety.",
    "lead": "Tolotra tadiavina, dia omanina, toerana ho fantatra. Tadiavo ny fampahalalana ilaina hanampy anao handroso, manerana an’i Madagasikara.",
    "popular": "Fantaro:",
    "examples": [
      {
        "label": "Farmasia",
        "query": "Trouver une pharmacie à Antananarivo"
      },
      {
        "label": "Toerana ipetrahana",
        "query": "Trouver un hôtel à Antananarivo"
      },
      {
        "label": "Lalana",
        "query": "Préparer un itinéraire à Madagascar"
      }
    ],
    "shortcuts": [
      "Fahasalamana & farmasia",
      "Dia & lalana",
      "Tambajotra & fifandraisana",
      "Filaminana & fanampiana"
    ],
    "servicesEyebrow": "NY ILAINA, EO AM-PELATANANAO",
    "servicesIntro": "Ho an’ny fiainana andavanandro sy ny dianao, tadiavo ny toerana sy ny tolotra ilainao.",
    "allServices": "Hijery ny tolotra rehetra",
    "featureEyebrow": "FIRENENA HO FANTATRA",
    "featureTitle": "Akaiky kokoa ny toerana.\nAkaiky kokoa anao.",
    "featureText": "Avy eo amin’ny manodidina anao ka hatramin’ny toerana halehanao, atambatr’i Connectéo amin’ny sari-tany iray ny fampahalalana eo an-toerana. Fantaro i Madagasikara ary omano ny dianao.",
    "featureAction": "Fantaro i Connectéo",
    "featureFacts": [
      "Tolotra akaiky",
      "Lalana eo amin’ny sari-tany",
      "Fampahalalana momba ny tambajotra"
    ],
    "stepsTitle": "Manomboka eto ny dingana manaraka.",
    "footerDescription": "Ny toerana, ny tolotra ary ny fampahalalana ilaina eto Madagasikara, atambatra amin’ny toerana iray.",
    "navigation": "Fantaro",
    "legal": "Fampahalalana ara-dalàna",
    "territory": "Madagasikara"
  },
  hero: {
    slides: [
      {
        title: "Apetraho ny fanontanianao",
        lead: "Hitadiavo haingana ny olona, ny toerana na ny dingana mety aminao eto Madagasikara.",
      },
      {
        title: "Mandehana am-pilaminana ary mifandray foana",
        lead: "Allée des Baobabs, Tsingy, Isalo… fantaro ny zava-mahatalanjona eto Madagasikara.",
      },
      {
        title: "Mijanòna mifandray na aiza na aiza",
        lead: "Sari-tany sy fampahalalana ilaina 24/24, na dia malemy aza ny tambajotra.",
      },
      {
        title: "Omano ny dianao",
        lead: "Lalana, halavirana ary toerana mahaliana mba handehanana am-pitoniana.",
      },
    ],
    searchPlaceholder: "Toerana, tolotra, fanontaniana…",
    searchLabel: "Ny fanontanianao",
    searchSubmit: "Tadiavo",
    coverLabel: "Sary fototra",
    photoLabel: "Sary {n} : {t}",
    emptyQuery: "Ampidiro toerana na fanontaniana.",
    searching: "Mitady « {q} »…",
    assistantDown: "Tsy afaka vonjimaika ny mpanampy. Andramo indray afaka kelikely.",
    sosSent: "Lasa ny fanairana. Efa nampandrenesina ny olon-nao.",
  },
  steps: {
    label: "Ahoana ny fandehany",
    tryLabel: "andramo",
    goLabel: "mandeha any amin'ny fizarana",
    items: [
      {
        title: "Apetraho ny fanontanianao",
        text: "Lazao anay izay tadiavinao : tolotra, toerana, dingana na fanampiana eo an-toerana.",
        example: "Farmasia eto Antananarivo",
      },
      {
        title: "Diniho",
        text: "Diniho ny toerana sy ny tambajotra eto Madagasikara.",
        example: "Diniho ny toerana eto Madagasikara",
      },
      {
        title: "Sintomy",
        text: "Ampiasao ny fampiharana mba hijanonana mifandray 24 ora/24 na aiza na aiza.",
        example: "Hijanona mifandray hatrany",
      },
    ],
  },
  gallery: {
    title: "Inona no tadiavinao androany?",
    prev: "Sary teo aloha",
    next: "Sary manaraka",
    carouselLabel: "Andian-tsarin'ny toerana",
    slides: [
      {
        "title": "Fahasalamana & farmasia",
        "place": "Mitadiava farmasia na tolotra ara-pahasalamana akaiky anao."
      },
      {
        "title": "Tambajotra & fifandraisana",
        "place": "Fantaro ny tambajotra any amin’ny toerana halehanao."
      },
      {
        "title": "Tolotra vonjy taitra",
        "place": "Mitadiava tolotra vonjy taitra sy tobim-pahasalamana."
      },
      {
        "title": "Dia & fizahantany",
        "place": "Fantaro ny toerana ary omano ny dianao."
      },
      {
        "title": "Filaminana & fanampiana",
        "place": "Mitadiava tolotra momba ny filaminana sy fanampiana."
      },
      {
        "title": "Hotely & toerana ipetrahana",
        "place": "Mitadiava toerana ipetrahana amin’ny dianao."
      }
    ],
  },
  downloadSection: {
    title: "Manaraka anao na aiza na aiza ny valiny.",
    text: "Sintomy maimaimpoana ny fampiharana ary midira amin'ny tolotra ilaina, 24 ora/24 manerana an'i Madagasikara, na dia voafetra aza ny fifandraisanao.",
    tags: ["Maimaimpoana", "Tsy mila internet", "24/24"],
    primary: "Sintomy ny fampiharana",
    secondary: "Hijery ny toerana",
    platforms: "Android • iOS • HarmonyOS — tsy mila kaonty, tsy mila internet",
    phoneName: "Connectéo",
    phoneSearch: "Farmasia akaiky",
    phoneCardTitle: "Foibe ara-pahasalamana",
    phoneCardSub: "1,2 km · Misokatra",
    floatLeft: "Angona eo an-toerana",
    floatRight: "Miasa ivelan'ny internet",
    phoneLabel: "Topimaso ny fampiharana Connectéo",
  },
  footer: {
    privacy: "Fiainana manokana",
    terms: "Fepetra fampiasana",
    deletion: "Famafana ny angona",
    backToTop: "Connectéo — hiverina eny ambony",
    download: "Misintona",
    about: "Mombamomba",
    connect: "Midira",
    secondaryNav: "Fitetezana fanampiny",
    note: "Connectéo — ny saritanin'i Madagasikara, na dia ivelan'ny internet aza.",
  },
};
