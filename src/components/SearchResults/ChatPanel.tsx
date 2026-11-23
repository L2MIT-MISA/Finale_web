import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ImageReponseIA, SourceIA } from "../../pages/Search/searchTypes";
import { SparkIcon } from "./icons";
import { plur } from "./placeFormat";

export interface Message {
  id: number;
  from: "user" | "ai";
  text: string;
  suggestions?: string[];
  sources?: SourceIA[];
  images?: ImageReponseIA[];
}

function PhotosReponse({ images }: { images: ImageReponseIA[] }) {
  const [cassees, setCassees] = useState<string[]>([]);
  const visibles = images.filter((image) => !cassees.includes(image.url));

  if (visibles.length === 0) return null;

  return (
    <div className="sr-photos-reponse">
      {visibles.map((image) => {
        const vignette = (
          <img src={image.url} alt={image.legende ?? ""} loading="lazy"
               onError={() => setCassees((c) => [...c, image.url])} />
        );
        return image.page ? (
          <a key={image.url} href={image.page} target="_blank" rel="noopener noreferrer nofollow" title={image.legende ?? undefined}>
            {vignette}
          </a>
        ) : (
          <span key={image.url} title={image.legende ?? undefined}>{vignette}</span>
        );
      })}
    </div>
  );
}

function domaine(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

interface Props {
  messages: Message[];
  busy: boolean;
  total: number;
  triees: boolean;
  /** Affiche la pastille « N lieux » et la carte « Voir les lieux trouvés » (vue discussion à côté de la carte). */
  showFound: boolean;
  placeholder?: string;
  onSend: (texte: string) => void;
  onShowList: () => void;
}

export default function ChatPanel({ messages, busy, total, triees, showFound, placeholder = "Posez votre question...", onSend, onShowList }: Props) {
  const [valeur, setValeur] = useState("");
  const corps = useRef<HTMLDivElement>(null);
  const pret = valeur.trim().length > 0 && !busy;

  useEffect(() => {
    if (corps.current) corps.current.scrollTop = corps.current.scrollHeight;
  }, [messages.length, busy, total]);

  function envoyer(e: FormEvent) {
    e.preventDefault();
    const t = valeur.trim();
    if (!t || busy) return;
    onSend(t);
    setValeur("");
  }

  return (
    <div className="sr-chat">
      <div className="sr-chat-head">
        <div className="sr-chat-avatar"><SparkIcon /></div>
        <div className="sr-chat-id">
          <div className="sr-chat-label">ASSISTANT CONNECTÉO</div>
          <div className="sr-chat-sub">Je vous aide à trouver le bon lieu</div>
        </div>
        {showFound && total > 0 && <span className="sr-chip-count">{plur(total, "lieu", "lieux")}</span>}
      </div>

      <div className="sr-chat-body" ref={corps} aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} className={`sr-message ${m.from}`}>
            {m.from === "ai" && m.images && m.images.length > 0 && <PhotosReponse images={m.images} />}
            <div className={`sr-bubble ${m.from}`}>{m.text}</div>
            {m.from === "ai" && m.sources && m.sources.length > 0 && (
              <ol className="sr-sources" aria-label="Sources">
                {m.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url ?? undefined} target="_blank" rel="noopener noreferrer nofollow">
                      <span className="sr-source-titre">{source.titre || domaine(source.url ?? "")}</span>
                      <span className="sr-source-domaine">{domaine(source.url ?? "")}</span>
                    </a>
                  </li>
                ))}
              </ol>
            )}
            {m.from === "ai" && m.suggestions && m.suggestions.length > 0 && (
              <div className="sr-suggestions">
                {m.suggestions.map((suggestion) => (
                  <button key={suggestion} type="button" onClick={() => onSend(suggestion)}>{suggestion}</button>
                ))}
              </div>
            )}
          </div>
        ))}

        {busy && (
          <div className="sr-bubble ai sr-typing" aria-label="L'assistant réfléchit"><span /><span /><span /></div>
        )}

        {!busy && showFound && total > 0 && (
          <div className="sr-found">
            <div className="sr-found-title">{plur(total, "lieu trouvé", "lieux trouvés")}</div>
            {triees && <div className="sr-found-sub">Classés par pertinence.</div>}
            <button type="button" className="sr-primary" onClick={onShowList}>Voir les lieux trouvés</button>
          </div>
        )}
      </div>

      <form className="sr-chat-form" role="search" onSubmit={envoyer}>
        <label htmlFor="chat-q" className="sr-sr">Posez votre question</label>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          id="chat-q"
          type="text"
          value={valeur}
          onChange={(e) => setValeur(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
        />
        <button type="submit" className={`sr-send${pret ? " on" : ""}`} disabled={!pret} aria-label="Envoyer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
    </div>
  );
}
