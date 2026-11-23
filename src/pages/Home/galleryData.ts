export interface GallerySlide {
  id: number;
  src: string;
  alt: string;
  title: string;
  place: string;
  query: string;
}

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 0,
    src: "/images/slide-1.jpg",
    alt: "Photo d'une pharmacie",
    title: "Pharmacie",
    place: "Repérez les pharmacies et services de santé à proximité.",
    query: "Trouver une pharmacie à Antananarivo",
  },
  {
    id: 1,
    src: "/images/slide-2.jpg",
    alt: "Endroit isolé pour l'accès hors réseau",
    title: "Hors réseau",
    place: "Accédez aux informations utiles même sans connexion.",
    query: "Couverture réseau à Madagascar",
  },
  {
    id: 2,
    src: "/images/slide-3.jpg",
    alt: "Pour urgence",
    title: "Urgence",
    place: "Trouvez rapidement les services d'urgence autour de vous.",
    query: "Trouver un service d’urgence à Antananarivo",
  },
  {
    id: 3,
    src: "/images/slide-4.jpg",
    alt: "Pour voyage et découverte de lieu",
    title: "Voyage",
    place: "Explorez les destinations et préparez votre itinéraire.",
    query: "Découvrir les destinations de Madagascar",
  },
  {
    id: 4,
    src: "/images/slide-5.jpg",
    alt: "Station de police pour la sécurité",
    title: "Sécurité",
    place: "Localisez les services de sécurité et d'assistance.",
    query: "Trouver un commissariat à Antananarivo",
  },
  {
    id: 5,
    src: "/images/slide-6.jpg",
    alt: "Dernière carte, hôtel",
    title: "Hôtel",
    place: "Découvrez les hébergements près de votre destination.",
    query: "Trouver un hôtel à Antananarivo",
  },
];

export const HERO_BACKGROUND = "/images/heroe.jpg";
