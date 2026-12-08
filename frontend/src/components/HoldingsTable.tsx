import { formatNumber, formatPLN, formatPct, formatSignedPLN, formatSignedPct, pnlClass } from "../format";
import type { Holding } from "../types";
import { WalletIcon } from "./ui";

export default function HoldingsTable({ holdings }: { holdings: Holding[] }) {
  if (holdings.length === 0) {
    return (
      <div className="card empty-state">
        <div className="portfolio-icon"><WalletIcon /></div>
        <p className="muted">Portfel jest pusty – dodaj pierwszą transakcję.</p>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <div className="card-header">
        <h2>Pozycje</h2>
        <span className="badge">{holdings.length}</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Spółka</th>
              <th>Sektor</th>
              <th>Liczba akcji</th>
              <th>Śr. koszt</th>
              <th>Kurs</th>
              <th>Wartość</th>
              <th>Zysk</th>
              <th>Udział</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((h) => (
              <tr key={h.ticker}>
                <td>
                  <div className="ticker-cell">
                    <span className="ticker-chip">{h.ticker}</span>
                    <span className="ticker-name">{h.name}</span>
                  </div>
                </td>
                <td>{h.sector ?? "–"}</td>
                <td>{formatNumber(h.quantity)}</td>
                <td>{formatPLN(h.avg_cost)}</td>
                <td>{formatPLN(h.last_close)}</td>
                <td className="strong">{formatPLN(h.market_value)}</td>
                <td className={pnlClass(h.unrealized_pnl)}>
                  {formatSignedPLN(h.unrealized_pnl)}
                  <span className="pnl-pct">{formatSignedPct(h.unrealized_pnl_pct)}</span>
                </td>
                <td>
                  <span className="weight-cell">
                    <span className="weight-bar"><span style={{ width: `${Math.min(100, (h.weight ?? 0) * 100)}%` }} /></span>
                    {formatPct(h.weight)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
