import { RISK_PROFILE_LABELS, type RecommendationAction, type RecommendationsResponse } from "../types";
import { InfoIcon, Loading } from "./ui";

const ACTION_LABELS: Record<RecommendationAction, string> = {
  ADD: "Rozważ dodanie",
  REDUCE: "Zmniejsz udział",
  CONSIDER_SELL: "Rozważ sprzedaż",
};

export default function RecommendationsList({ data }: { data: RecommendationsResponse | null }) {
  if (data === null) return <Loading>Ładowanie rekomendacji…</Loading>;

  return (
    <section className="recs-section">
      <div className="card-header">
        <h2>Rekomendacje modelu</h2>
      </div>
      {data.scores_date ? (
        <div className="recs-meta">
          <span className="meta-pill">Profil <b>{RISK_PROFILE_LABELS[data.risk_profile]}</b></span>
          <span className="meta-pill">Model <b>{data.model_version}</b></span>
          <span className="meta-pill">Dane na <b>{new Date(data.scores_date).toLocaleDateString("pl-PL")}</b></span>
        </div>
      ) : (
        <p className="muted">Brak ocen modelu – uruchom skrypt score.py.</p>
      )}

      {data.scores_date && data.recommendations.length === 0 && (
        <p className="card muted">Portfel spełnia wszystkie reguły Twojego profilu – brak propozycji zmian.</p>
      )}

      <div className="recs">
        {data.recommendations.map((r) => (
          <article key={r.ticker} className={`card rec rec-${r.action.toLowerCase()}`}>
            <div className="rec-header">
              <span className="ticker-chip">{r.ticker}</span>
              <span className="rec-title">
                <strong>{r.name}</strong>
                {r.sector && <span className="muted">{r.sector}</span>}
              </span>
              <span className="rec-action">{ACTION_LABELS[r.action]}</span>
            </div>
            <ul>
              {r.reasons.map((reason) => <li key={reason}>{reason}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <p className="disclaimer"><InfoIcon />{data.disclaimer}</p>
    </section>
  );
}
