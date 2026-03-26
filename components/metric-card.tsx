import { GlassPanel } from "@/components/glass-panel";

type MetricCardProps = {
  label: string;
  value: string;
  hint: string;
};

export function MetricCard({ label, value, hint }: MetricCardProps) {
  return (
    <GlassPanel className="metric-card fade-up">
      <span className="label">{label}</span>
      <div className="metric-card__value">{value}</div>
      <div className="metric-card__hint">{hint}</div>
    </GlassPanel>
  );
}
