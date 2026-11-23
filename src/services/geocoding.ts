import type { Lieu } from "../components/ConnecteoMap/types";

interface NominatimItem {
  lat: string;
  lon: string;
  display_name: string;
  name?: string;
  boundingbox?: string[];
}

interface SearchOptions {
  limite?: number;
  signal?: AbortSignal;
  lang?: string;
  madagascarSeulement?: boolean;
}

export async function chercherLieux(texte: string, {
  limite = 5, signal, lang = "fr", madagascarSeulement = false,
}: SearchOptions = {}): Promise<Lieu[]> {
  const params = new URLSearchParams({
    format: "json", addressdetails: "0", limit: String(limite),
    "accept-language": lang, viewbox: "47.35,-18.75,47.65,-19.05", q: texte,
  });
  if (madagascarSeulement) params.set("countrycodes", "mg");
  const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`, { signal });
  if (!response.ok) throw new Error("Service de recherche indisponible.");
  const data = await response.json() as NominatimItem[];
  if (!Array.isArray(data)) throw new Error("Réponse de recherche invalide.");
  return data.flatMap((item) => {
    const lat = Number(item.lat);
    const lng = Number(item.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180 || !item.display_name) return [];
    const morceaux = item.display_name.split(",").map((part) => part.trim());
    const [sud, nord, ouest, est] = (item.boundingbox ?? []).map(Number);
    const bboxValide = [sud, nord, ouest, est].every(Number.isFinite) &&
      sud >= -90 && nord <= 90 && sud <= nord && ouest >= -180 && est <= 180 && ouest <= est;
    return [{ lat, lng, nom: item.display_name, libelle: item.name || morceaux[0],
      adresse: morceaux.slice(1).join(", "), bbox: bboxValide ? { sud, nord, ouest, est } : null }];
  });
}
