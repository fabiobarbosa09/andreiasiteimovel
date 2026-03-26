import Link from "next/link";

import { GlassPanel } from "@/components/glass-panel";
import { MetricCard } from "@/components/metric-card";
import { PropertyCard } from "@/components/property-card";
import { SectionTitle } from "@/components/section-title";
import { StatusPill } from "@/components/status-pill";
import { VisitCard } from "@/components/visit-card";
import { properties, visits } from "@/data/mock-data";

export default function DashboardPage() {
  const destaque = properties[0];

  return (
    <div className="page-stack">
      <header className="page-header">
        <span className="eyebrow">Link House Visitas</span>
        <h1 className="page-title">Operacao imobiliaria com clima de app premium.</h1>
        <p className="page-subtitle">
          Painel desenhado para Andreia acompanhar imoveis, agenda, resposta dos proprietarios e
          sinais de interesse sem depender de conversas soltas.
        </p>

        <div className="hero-strip">
          <Link className="chip" href="/imoveis/novo">
            Novo Imovel
          </Link>
          <Link className="chip" href="/visitas/nova">
            Agendar Visita
          </Link>
          <Link className="chip" href="/proprietario">
            Fluxo Proprietario
          </Link>
        </div>
      </header>

      <div className="detail-grid">
        <GlassPanel className="hero-card fade-up" tone="warm">
          <div className="info-pair">
            <span className="label">Destaque do dia</span>
            <div className="hero-card__value">Visitas que viram argumento comercial.</div>
            <p className="page-subtitle">
              O app combina linguagem sofisticada de mercado imobiliario com operacao objetiva:
              cadastro, confirmacao, questionario e leitura de interesse.
            </p>
          </div>

          <div className="tag-list">
            <span className="tag">PWA instalavel</span>
            <span className="tag">Glassmorphism editorial</span>
            <span className="tag">Fluxo mobile-first</span>
          </div>

          <div className="page-actions">
            <Link className="primary-button" href={`/imoveis/${destaque.slug}`}>
              Abrir Imovel Destaque
            </Link>
            <Link className="secondary-button" href="/relatorios">
              Ver Diagnosticos
            </Link>
          </div>
        </GlassPanel>

        <GlassPanel className="hero-card fade-up fade-up-delay-1" tone="dark">
          <div className="info-row">
            <div className="info-pair">
              <span className="label">Proxima visita</span>
              <strong>{visits[0].propertyName}</strong>
            </div>
            <StatusPill value={visits[0].status} />
          </div>

          <div className="info-pair">
            <span className="microcopy">{visits[0].scheduledFor}</span>
            <p className="page-subtitle">
              {visits[0].visitorName} visita a unidade com proprietario ja confirmado e feedback
              pos-visita programado.
            </p>
          </div>

          <div className="summary-grid">
            <span className="tag">Visitante: {visits[0].visitorName}</span>
            <span className="tag">Canal: WhatsApp</span>
            <span className="tag">Interesse: {visits[0].sentiment}</span>
          </div>
        </GlassPanel>
      </div>

      <div className="metric-grid">
        <MetricCard label="Visitas Hoje" value="04" hint="2 confirmadas e 1 concluida ate agora" />
        <MetricCard label="Imoveis Ativos" value="18" hint="3 em destaque e 2 aguardando fotos" />
        <MetricCard label="Taxa de Resposta" value="82%" hint="Media de retorno dos proprietarios" />
      </div>

      <SectionTitle
        actionHref="/visitas"
        actionLabel="Abrir Agenda"
        description="Visibilidade rapida do que acontece agora e do que ainda depende de resposta."
        title="Proximas Visitas"
      />

      <div className="visit-list">
        {visits.slice(0, 2).map((visit) => (
          <VisitCard key={visit.id} visit={visit} />
        ))}
      </div>

      <SectionTitle
        actionHref="/imoveis"
        actionLabel="Todos os Imoveis"
        description="Cards amplos com linguagem mais refinada para facilitar leitura rapida no celular."
        title="Imoveis Recentes"
      />

      <div className="property-grid">
        {properties.map((property) => (
          <PropertyCard key={property.slug} property={property} />
        ))}
      </div>
    </div>
  );
}
