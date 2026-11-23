import type { Lieu } from "../../pages/Search/searchTypes";

export const fmt1 = (v: number) => v.toFixed(1).replace(".", ",");
export const plur = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;

export function typeDe(l: Lieu) {
  const brut = l.categorie ?? l.niveau;
  if (!brut) return null;
  const fin = brut.split(".").pop() ?? brut;
  const t = fin.replace(/_/g, " ");
  return t.charAt(0).toUpperCase() + t.slice(1);
}

export function libellePrecision(l: Lieu) {
  return l.approximatif ? "Approximative (centre de la zone)" : "Précise";
}

export function urlHttp(u?: string | null) {
  return u && /^https?:\/\//i.test(u) ? u : null;
}
