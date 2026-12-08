import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import type { Portfolio } from "../types";
import { ArrowRightIcon, Loading, WalletIcon } from "../components/ui";

export default function PortfoliosPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[] | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<Portfolio[]>("/portfolios")
      .then(setPortfolios)
      .catch((err) => setError(err.message));
  }, []);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const created = await api<Portfolio>("/portfolios", { method: "POST", body: JSON.stringify({ name }) });
      setPortfolios((current) => [...(current ?? []), created]);
      setName("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nie udało się utworzyć portfela");
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <p className="eyebrow">Przegląd</p>
          <h1>Moje portfele</h1>
          <p className="muted">Wybierz portfel, aby zobaczyć wycenę, strukturę i rekomendacje.</p>
        </div>
      </div>

      {portfolios === null ? (
        <Loading />
      ) : portfolios.length === 0 ? (
        <div className="card empty-state">
          <div className="portfolio-icon"><WalletIcon /></div>
          <p className="muted">Nie masz jeszcze portfela. Utwórz pierwszy poniżej.</p>
        </div>
      ) : (
        <ul className="portfolio-list">
          {portfolios.map((p) => (
            <li key={p.id}>
              <Link to={`/portfolios/${p.id}`} className="card portfolio-card">
                <div className="portfolio-card-top">
                  <span className="portfolio-icon"><WalletIcon /></span>
                  <span className="arrow"><ArrowRightIcon /></span>
                </div>
                <div>
                  <strong>{p.name}</strong>
                  <span className="muted">Utworzony {new Date(p.created_at).toLocaleDateString("pl-PL")}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="card create-card">
        <h2>Nowy portfel</h2>
        <form className="inline-form" onSubmit={handleCreate}>
          <input placeholder="Nazwa nowego portfela" value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} />
          <button type="submit">Utwórz portfel</button>
        </form>
        {error && <p className="error">{error}</p>}
      </div>
    </>
  );
}