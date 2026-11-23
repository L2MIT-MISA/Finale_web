import { useCallback, useEffect, useRef, useState } from "react";
import ConnecteoMap from "../../components/ConnecteoMap/ConnecteoMap";
import DirectPlaceSearch from "../../components/DirectPlaceSearch/DirectPlaceSearch";
import type { Lieu as LieuGeocode } from "../../components/ConnecteoMap/types";
import ChatPanel, { type Message } from "../../components/SearchResults/ChatPanel";
import PlaceInfo from "../../components/SearchResults/PlaceInfo";
import PlacesList from "../../components/SearchResults/PlacesList";
import { demanderIA, imagesDe, lieuxDe, messagesDe, sourcesWebDe } from "../../services/assistant";
import type { CarteIA, ImageReponseIA, Lieu, SourceIA } from "./searchTypes";
import "../../components/SearchResults/SearchResults.css";
import "./SearchPage.css";

export const REQUETE_KEY = "connecteo-requete";

function lireRequete(): string {
  try {
    return sessionStorage.getItem(REQUETE_KEY)?.trim() ?? "";
  } catch {
    return "";
  }
}

export default function SearchPage() {
  const [initiale] = useState(lireRequete);
  const [messages, setMessages] = useState<Message[]>(() => [
    initiale
      ? { id: 0, from: "user", text: initiale }
      : { id: 0, from: "ai", text: "Que cherchez-vous ? Décrivez un lieu ou un besoin." },
  ]);
  const [lieux, setLieux] = useState<Lieu[]>([]);
  const [sources, setSources] = useState<SourceIA[]>([]);
  const [carte, setCarte] = useState<CarteIA | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [demandeItineraire, setDemandeItineraire] = useState(0);
  const [vue, setVue] = useState<"chat" | "liste">("chat");
  const [busy, setBusy] = useState(Boolean(initiale));
  const [infoMasquee, setInfoMasquee] = useState(false);
  const [assistantReduit, setAssistantReduit] = useState(false);
  const [lieuDirect, setLieuDirect] = useState<LieuGeocode | null>(null);

  const idRef = useRef(1);
  const ctrlRef = useRef<AbortController | null>(null);

  const ajouter = useCallback((from: Message["from"], text: string, suggestions?: string[], sourcesWeb?: SourceIA[],
                               images?: ImageReponseIA[]) => {
    setMessages((m) => [...m, { id: idRef.current++, from, text, suggestions, sources: sourcesWeb, images }]);
  }, []);

  const lancer = useCallback(
    async (texte: string) => {
      ctrlRef.current?.abort();
      const ctrl = new AbortController();
      ctrlRef.current = ctrl;
      setBusy(true);
      try {
        const rep = await demanderIA(texte, ctrl.signal);
        if (ctrl.signal.aborted) return;
        if (rep.avertissements?.length) console.warn("[IA]", rep.avertissements);

        const nouveaux = lieuxDe(rep);
        // Le backend indique explicitement quand une réponse conversationnelle doit garder la carte actuelle.
        if (!rep.garder_resultats) {
          setLieux(nouveaux);
          setSources(rep.sources ?? []);
          setCarte(rep.carte ?? null);
          setSelectedId(null);
        }
        const versListe = Boolean(rep.ouvrir_carte) && nouveaux.length > 0;
        setVue(versListe ? "liste" : "chat");
        const textes = messagesDe(rep);
        const web = sourcesWebDe(rep);
        const photos = imagesDe(rep);
        textes.forEach((t, index) => {
          const dernier = index === textes.length - 1;
          ajouter("ai", t, dernier ? rep.suggestions : undefined, dernier ? web : undefined, dernier ? photos : undefined);
        });
      } catch {
        if (ctrl.signal.aborted) return;
        ajouter("ai", "L'assistant est indisponible. Réessayez dans un instant.");
      } finally {
        if (!ctrl.signal.aborted) setBusy(false);
      }
    },
    [ajouter],
  );

  useEffect(() => {
    if (initiale) void lancer(initiale);
    return () => ctrlRef.current?.abort();
  }, [initiale, lancer]);

  function envoyer(texte: string) {
    setLieuDirect(null);
    ajouter("user", texte);
    try {
      sessionStorage.setItem(REQUETE_KEY, texte);
    } catch {
      /* stockage indisponible */
    }
    void lancer(texte);
  }

  const selected = lieux.find((l) => l.id === selectedId) ?? null;
  const triees = lieux.length > 1;

  function choisirLieu(id: string) {
    setLieuDirect(null);
    setSelectedId(id);
    setInfoMasquee(false);
    if (window.matchMedia("(max-width: 760px)").matches) setAssistantReduit(true);
  }

  return (
    <main className="search-map-page">
      <div className={`search-map-tools${assistantReduit ? " search-map-tools--collapsed" : ""}`}>
        <DirectPlaceSearch
          onSelect={(lieu) => {
            setLieuDirect(lieu);
            setSelectedId(null);
            if (window.matchMedia("(max-width: 760px)").matches) setAssistantReduit(true);
          }}
          onClear={() => setLieuDirect(null)}
        />
        <aside id="map-assistant" className="search-map-side" hidden={assistantReduit} aria-label="Discussion et résultats de recherche">
          <button type="button" className="search-assistant-minimize" onClick={() => setAssistantReduit(true)}
            aria-label="Réduire l’assistant" title="Réduire l’assistant">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14" /></svg>
          </button>
          {vue === "chat" ? (
            <ChatPanel
              messages={messages}
              busy={busy}
              total={lieux.length}
              triees={triees}
              showFound={true}
              onSend={envoyer}
              onShowList={() => { setSelectedId(null); setVue("liste"); }}
            />
          ) : (
            <PlacesList
              lieux={lieux}
              selectedId={selectedId}
              onSelect={(l) => choisirLieu(l.id)}
              onBack={() => { setSelectedId(null); setVue("chat"); }}
            />
          )}
        </aside>
      </div>
      {assistantReduit && <button type="button" className="search-assistant-launcher" onClick={() => setAssistantReduit(false)}
        aria-expanded={false} aria-controls="map-assistant">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l-2 2V11.5a9.5 9.5 0 0 1 19 0Z" /><path d="M7 11h10M7 15h6" /></svg>
        Assistant Connectéo
      </button>}

      {/* La carte et la discussion sont disponibles dès l'ouverture de la page. */}
        <section className="search-map-column" aria-label="Carte et informations">
          <div className="sr-map-wrap">
            <ConnecteoMap
              lieux={lieux}
              carte={carte}
              selected={lieuDirect ? {
                id: `direct:${lieuDirect.lat},${lieuDirect.lng},${lieuDirect.nom}`,
                nom: lieuDirect.libelle,
                sousTitre: lieuDirect.adresse,
                position: { lat: lieuDirect.lat, lng: lieuDirect.lng },
                bbox: lieuDirect.bbox,
              } : selected}
              demandeItineraire={demandeItineraire}
              masquerFicheSelection
              onSelect={(l) => choisirLieu(String(l.id))}
            />
          </div>
          {selected && (
            <div className="search-map-details">
            <PlaceInfo
              key={selected.id}
              lieu={selected}
              sources={sources}
              onItineraire={() => { setDemandeItineraire((n) => n + 1); setAssistantReduit(true); setInfoMasquee(true); }}
              masque={infoMasquee}
              onToggleMasque={() => setInfoMasquee((v) => !v)}
            />
            </div>
          )}
        </section>
    </main>
  );
}
