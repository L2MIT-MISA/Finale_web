import type { ReactNode } from "react";

export type CarteId = "photos" | "infos" | "securite" | "transport" | "reseau";

interface Props {
  id: CarteId;
  titre: string;
  badge?: { texte: string; ton: string } | null;
  /** Carte actuellement développée (null = aucune). */
  ouvert: CarteId | null;
  large?: boolean;
  resume: ReactNode;
  /** Absent : carte d'information seule, sans « Voir plus ». */
  details?: ReactNode;
  onOuvrir: (id: CarteId) => void;
  onFermer: () => void;
}

// Une carte de la bande sous la carte : résumé + « Voir plus », ou détail seul + « Voir moins ».
// Quand une carte est développée, les autres se masquent pour lui laisser la place.
export default function CarteLieu({ id, titre, badge, ouvert, large = false, resume, details, onOuvrir, onFermer }: Props) {
  const estOuverte = ouvert === id && details !== undefined;
  if (ouvert && ouvert !== id) return null;

  return (
    <article className={`sr-card${estOuverte ? " open" : ""}${large ? " wide" : ""}`}>
      <div className="sr-card-head">
        <h3>{titre}</h3>
        {badge && <span className={`sr-badge ${badge.ton}`}>{badge.texte}</span>}
        {estOuverte && <button type="button" className="sr-less" onClick={onFermer}>Voir moins ↑</button>}
      </div>
      {estOuverte ? details : resume}
      {!estOuverte && details !== undefined && <button type="button" className="sr-more" onClick={() => onOuvrir(id)}>Voir plus ↓</button>}
    </article>
  );
}
