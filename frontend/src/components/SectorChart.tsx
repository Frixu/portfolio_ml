import { Bar, BarChart, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { formatPct } from "../format";
import type { Holding } from "../types";

export default function SectorChart({ holdings }: { holdings: Holding[] }) {
  const bySector = new Map<string, number>();
  for (const h of holdings) {
    if (h.weight === null) continue;
    const sector = h.sector ?? "Inne";
    bySector.set(sector, (bySector.get(sector) ?? 0) + h.weight);
  }
  const data = [...bySector]
    .map(([sector, weight]) => ({ sector, weight }))
    .sort((a, b) => b.weight - a.weight);

  return (
    <div className="card">
      <div className="card-header">
        <h2>Struktura według sektorów</h2>
        {data.length > 0 && <span className="muted">{data.length} sekt.</span>}
      </div>
      {data.length === 0 ? (
        <p className="muted">Brak pozycji w portfelu.</p>
      ) : (
        <ResponsiveContainer width="100%" height={Math.max(80, data.length * 44)}>
          <BarChart data={data} layout="vertical" margin={{ left: 0, right: 64, top: 0, bottom: 0 }}>
            <XAxis type="number" domain={[0, 1]} hide />
            <YAxis
              type="category" dataKey="sector" width={160} tickLine={false} axisLine={false}
              tick={{ fill: "#b3bdcf", fontSize: 13 }}
            />
            <Bar
              dataKey="weight" fill="#5b82ff" radius={[6, 6, 6, 6]} barSize={18} isAnimationActive={false}
              background={{ fill: "#1d2638", radius: 6 }}
            >
              <LabelList
                dataKey="weight" position="right" formatter={(v) => formatPct(Number(v))}
                style={{ fill: "#e7ebf3", fontSize: 13, fontWeight: 600 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}