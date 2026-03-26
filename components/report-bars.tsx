import type { ReportBar } from "@/data/mock-data";

type ReportBarsProps = {
  bars: ReportBar[];
};

export function ReportBars({ bars }: ReportBarsProps) {
  return (
    <div className="bar-list" aria-label="Indicadores do diagnostico">
      {bars.map((bar) => (
        <div key={bar.label} className="bar-row">
          <div className="info-row">
            <span>{bar.label}</span>
            <strong>{bar.value}%</strong>
          </div>
          <div className="bar-track" aria-hidden="true">
            <div className="bar-fill" style={{ width: `${bar.value}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
