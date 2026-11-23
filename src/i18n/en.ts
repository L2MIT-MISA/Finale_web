import type { PartialDict } from "./types";

/* ==================================================================
 * ENGLISH — complete translation (review welcome).
 * Everything is filled, so English never falls back to French.
 * Structure must mirror src/i18n/fr.ts.
 * ================================================================== */
export const en: PartialDict = {
  nav: {
    home: "Home",
    map: "Explore the map",
    closeMenu: "Close menu",
    discover: "Discover",
    download: "Download",
    about: "About",
    connect: "Sign in",
    account: "My account",
    signOut: "Sign out",
    signingOut: "Signing out…",
    chooseLanguage: "Choose language",
    languageMenu: "Available languages",
    openMenu: "Open menu",
    mobileMenu: "Mobile menu",
  },
  home: {
    "eyebrow": "YOUR GUIDE TO MADAGASCAR",
    "title": "The right place.",
    "titleAccent": "At the right time.",
    "lead": "A service to find, a journey to plan, a place to discover. Find the information that helps you move forward, anywhere in Madagascar.",
    "popular": "Discover:",
    "examples": [
      {
        "label": "Pharmacies",
        "query": "Trouver une pharmacie à Antananarivo"
      },
      {
        "label": "Accommodation",
        "query": "Trouver un hôtel à Antananarivo"
      },
      {
        "label": "Routes",
        "query": "Préparer un itinéraire à Madagascar"
      }
    ],
    "shortcuts": [
      "Health & pharmacies",
      "Travel & routes",
      "Network & connectivity",
      "Safety & assistance"
    ],
    "servicesEyebrow": "THE ESSENTIALS, WITHIN REACH",
    "servicesIntro": "For everyday life and your next journey, find the places and services you need.",
    "allServices": "Explore all services",
    "featureEyebrow": "A COUNTRY TO EXPLORE",
    "featureTitle": "Closer to places.\nCloser to you.",
    "featureText": "From your neighbourhood to your next destination, Connectéo brings local information together on one map. Explore Madagascar and plan the next part of your journey.",
    "featureAction": "Discover Connectéo",
    "featureFacts": [
      "Nearby services",
      "Routes on the map",
      "Connectivity information"
    ],
    "stepsTitle": "Your next step starts here.",
    "footerDescription": "Places, services and useful information in Madagascar, all in one place.",
    "navigation": "Explore",
    "legal": "Legal information",
    "territory": "Madagascar"
  },
  hero: {
    slides: [
      {
        title: "Ask your question",
        lead: "Quickly find the right contact, place or procedure on the map of Madagascar.",
      },
      {
        title: "Travel safely and stay connected",
        lead: "Avenue of the Baobabs, Tsingy, Isalo… explore the wonders of Madagascar.",
      },
      {
        title: "Stay connected everywhere",
        lead: "Maps and useful info 24/7, even when the network is weak.",
      },
      {
        title: "Plan your itinerary",
        lead: "Routes, distances and points of interest for stress-free travel.",
      },
    ],
    searchPlaceholder: "A place, a service, a question…",
    searchLabel: "Your question",
    searchSubmit: "Search",
    coverLabel: "Cover photos",
    photoLabel: "Photo {n}: {t}",
    emptyQuery: "Enter a place or a question.",
    searching: "Searching for “{q}”…",
    assistantDown: "The assistant is unavailable. Please try again in a moment.",
    sosSent: "Alert sent. Your contacts have been notified.",
  },
  steps: {
    label: "How it works",
    tryLabel: "try",
    goLabel: "go to section",
    items: [
      {
        title: "Ask your question",
        text: "Tell us what you're looking for: a service, a place, a procedure or local help.",
        example: "A pharmacy in Antananarivo",
      },
      {
        title: "Explore",
        text: "Explore Madagascar's destinations and connectivity.",
        example: "Explore Madagascar's destinations",
      },
      {
        title: "Download",
        text: "Use the app to stay connected 24/7 anywhere.",
        example: "Stay connected everywhere",
      },
    ],
  },
  gallery: {
    title: "What are you looking for today?",
    prev: "Previous image",
    next: "Next image",
    carouselLabel: "Photo carousel",
    slides: [
      {
        "title": "Health & pharmacies",
        "place": "Find a pharmacy or health service near you."
      },
      {
        "title": "Network & connectivity",
        "place": "Check network coverage at your destination."
      },
      {
        "title": "Emergency services",
        "place": "Locate emergency services and health centres."
      },
      {
        "title": "Travel & discovery",
        "place": "Explore destinations and plan your journey."
      },
      {
        "title": "Safety & assistance",
        "place": "Find local safety and assistance services."
      },
      {
        "title": "Hotels & accommodation",
        "place": "Find a place to stay for your next trip."
      }
    ],
  },
  downloadSection: {
    title: "Your answers go with you everywhere.",
    text: "Download the free app and access essential services 24/7 across Madagascar, even when your connection is limited.",
    tags: ["Free", "Offline", "24/7"],
    primary: "Download the app",
    secondary: "See destinations",
    platforms: "Android • iOS • HarmonyOS — no account, no connection required",
    phoneName: "Connectéo",
    phoneSearch: "Nearby pharmacy",
    phoneCardTitle: "Health center",
    phoneCardSub: "1.2 km away · Open",
    floatLeft: "Local data",
    floatRight: "Offline access",
    phoneLabel: "Preview of the Connectéo app",
  },
  footer: {
    backToTop: "Connectéo — back to top",
    download: "Download",
    about: "About",
    connect: "Sign in",
    privacy: "Privacy",
    terms: "Terms of use",
    deletion: "Data deletion",
    secondaryNav: "Secondary navigation",
    note: "Connectéo — the map of Madagascar, even offline.",
  },
};
