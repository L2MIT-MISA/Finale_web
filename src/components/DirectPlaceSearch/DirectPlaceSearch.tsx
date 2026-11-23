import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import type { Lieu } from "../ConnecteoMap/types";
import { chercherLieux } from "../../services/geocoding";
import { useLang } from "../../i18n/LanguageContext";
import "./DirectPlaceSearch.css";

const COPY = {
  FR: { label: "Rechercher un lieu sur la carte", placeholder: "Rechercher un lieu…", search: "Rechercher", clear: "Effacer la recherche", results: "Lieux correspondants", empty: "Aucun lieu trouvé à Madagascar. Essayez un nom plus précis.", error: "La recherche est indisponible. Réessayez dans un instant.", loading: "Recherche en cours…", language: "fr" },
  EN: { label: "Search for a place on the map", placeholder: "Search for a place…", search: "Search", clear: "Clear search", results: "Matching places", empty: "No place found in Madagascar. Try a more specific name.", error: "Search is unavailable. Please try again shortly.", loading: "Searching…", language: "en" },
  MG: { label: "Hitady toerana amin'ny sarintany", placeholder: "Hitady toerana…", search: "Hitady", clear: "Hamafa ny fikarohana", results: "Toerana hita", empty: "Tsy nahita toerana teto Madagasikara. Andramo anarana mazava kokoa.", error: "Tsy afaka mikaroka izao. Andramo indray afaka fotoana fohy.", loading: "Mikaroka…", language: "mg" },
};

interface Props {
  onSelect: (lieu: Lieu) => void;
  onClear: () => void;
}

export default function DirectPlaceSearch({ onSelect, onClear }: Props) {
  const { lang } = useLang();
  const t = COPY[lang];
  const [valeur, setValeur] = useState("");
  const [resultats, setResultats] = useState<Lieu[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [ouvert, setOuvert] = useState(false);
  const [actif, setActif] = useState(0);
  const ctrl = useRef<AbortController | null>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => () => ctrl.current?.abort(), []);
  useEffect(() => {
    if (ouvert) document.getElementById(`direct-place-option-${actif}`)?.scrollIntoView({ block: "nearest" });
  }, [actif, ouvert]);
  useEffect(() => {
    if (!ouvert) return;
    function fermer(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOuvert(false);
    }
    document.addEventListener("pointerdown", fermer);
    return () => document.removeEventListener("pointerdown", fermer);
  }, [ouvert]);

  function modifier(texte: string) {
    ctrl.current?.abort();
    setBusy(false);
    setValeur(texte);
    setResultats([]);
    setMessage("");
    setOuvert(false);
    if (!texte.trim()) onClear();
  }

  function choisir(lieu: Lieu) {
    setValeur(lieu.libelle);
    setOuvert(false);
    setMessage("");
    onSelect(lieu);
    input.current?.focus();
  }

  async function rechercher(event: FormEvent) {
    event.preventDefault();
    const texte = valeur.trim();
    if (!texte || busy) return;
    ctrl.current?.abort();
    const request = new AbortController();
    ctrl.current = request;
    setBusy(true);
    setOuvert(false);
    setMessage("");
    try {
      const lieux = await chercherLieux(texte, { signal: request.signal, lang: t.language, madagascarSeulement: true });
      if (request.signal.aborted) return;
      setResultats(lieux);
      setActif(0);
      if (lieux.length === 1) choisir(lieux[0]);
      else {
        setMessage(lieux.length === 0 ? t.empty : "");
        setOuvert(true);
      }
    } catch {
      if (request.signal.aborted) return;
      setResultats([]);
      setMessage(t.error);
      setOuvert(true);
    } finally {
      if (!request.signal.aborted) setBusy(false);
    }
  }

  function naviguer(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") { setOuvert(false); return; }
    if (!ouvert || resultats.length === 0) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setActif((index) => (index + (event.key === "ArrowDown" ? 1 : -1) + resultats.length) % resultats.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      choisir(resultats[actif]);
    }
  }

  return (
    <div className="direct-place-search" ref={wrapper}>
      <form className="direct-place-search__form" role="search" aria-label={t.label} onSubmit={rechercher}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
        <input ref={input} type="search" role="combobox" aria-autocomplete="list" aria-label={t.label}
          aria-expanded={ouvert && resultats.length > 0} aria-controls="direct-place-results"
          aria-activedescendant={ouvert && resultats.length > 0 ? `direct-place-option-${actif}` : undefined}
          value={valeur} onChange={(event) => modifier(event.target.value)} onKeyDown={naviguer}
          placeholder={t.placeholder} autoComplete="off" />
        {valeur && <button type="button" className="direct-place-search__clear" aria-label={t.clear} title={t.clear}
          onClick={() => { modifier(""); input.current?.focus(); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>}
        <button type="submit" className="direct-place-search__submit" disabled={busy || !valeur.trim()}
          aria-label={busy ? t.loading : t.search} title={t.search}>
          {busy ? <span className="direct-place-search__spinner" /> : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>}
        </button>
      </form>
      <span className="sr-sr" role="status">{busy ? t.loading : message}</span>
      {ouvert && <div className="direct-place-search__dropdown">
        {message ? <p className="direct-place-search__message">{message}</p> :
          <div id="direct-place-results" role="listbox" aria-label={t.results}>
            {resultats.map((lieu, index) => <button key={`${lieu.lat},${lieu.lng},${lieu.nom}`} type="button"
              id={`direct-place-option-${index}`} role="option" aria-selected={actif === index}
              className="direct-place-search__result" onPointerMove={() => setActif(index)} onClick={() => choisir(lieu)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
              <span><strong>{lieu.libelle}</strong><span>{lieu.adresse}</span></span>
            </button>)}
          </div>}
      </div>}
    </div>
  );
}
