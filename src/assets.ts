/** Seules les images officielles de public/images sont affichées dans l'application. */
const officialImages = new Set([
  "hero.jpg", "heroe.jpg",
  "slide-1.jpg", "slide-2.jpg", "slide-3.jpg", "slide-4.jpg", "slide-5.jpg", "slide-6.jpg",
  "login_1.jpeg", "login_2.png", "login_3.png", "login_4.png", "login_5.png", "login_6.png",
  "google.png", "facebook.png",
].map((name) => `/images/${name}`));

export function isOfficialImage(url: string): boolean {
  return officialImages.has(url);
}
