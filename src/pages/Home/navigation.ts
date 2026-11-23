export function searchFromHome(query: string) {
  try {
    sessionStorage.setItem("connecteo-requete", query);
  } catch {
    /* La carte reste accessible lorsque le stockage du navigateur est désactivé. */
  }
  window.location.hash = "#pages/Search";
}
