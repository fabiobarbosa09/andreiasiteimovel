import { GlassPanel } from "@/components/glass-panel";
import { MetricCard } from "@/components/metric-card";
import { SectionTitle } from "@/components/section-title";
import { VisitCard } from "@/components/visit-card";
import { visits } from "@/data/mock-data";

export default function VisitasPage() {
  return (
    <div className="page-stack">
      <header className="page-header">
        <span className="eyebrow">Agenda</span>
        <h1 className="page-title">Visitas organizadas como uma operacao viva.</h1>
        <p className="page-subtitle">
          Aqui a Andreia enxerga o que foi confirmado, o que depende do proprietario e o que ja
          virou aprendizagem para o imovel.
        </p>

        <div className="chip-row">
          <button className="chip" type="button">
            Todas
          </button>
          <button className="chip" type="button">
            Confirmadas
          </button>
          <button className="chip" type="button">
            Pendentes
          </button>
          <button className="chip" type="button">
            Realizadas
          </button>
        </div>
      </header>

      <div className="metric-grid">
        <MetricCard label="Hoje" value="04" hint="Janela mais quente entre 15h e 18h" />
        <MetricCard label="Pendentes" value="03" hint="Aguardando aceite ou sugestao de data" />
        <MetricCard label="Concluidas" value="12" hint="Com feedback parcial ou total registrado" />
      </div>

      <SectionTitle
        description="Cards focados no status, no visitante e no retorno do proprietario."
        title="Historico de Visitas"
      />

      <div className="visit-list">
        {visits.map((visit) => (
          <VisitCard key={visit.id} visit={visit} />
        ))}
      </div>

      <GlassPanel className="hero-card fade-up" tone="warm">
        <div className="info-pair">
          <span className="label">Observacao de UX</span>
          <strong>Push nao precisa ser dependencia do MVP.</strong>
          <p className="page-subtitle">
            O fluxo foi desenhado para funcionar com links, confirmacoes no app e fallback por
            WhatsApp. Assim o PWA continua leve e confiavel desde o piloto.
          </p>
        </div>
      </GlassPanel>
    </div>
  );
}
