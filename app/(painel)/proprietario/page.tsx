import Link from "next/link";

import { GlassPanel } from "@/components/glass-panel";
import { SectionTitle } from "@/components/section-title";
import { StatusPill } from "@/components/status-pill";
import { properties, visits } from "@/data/mock-data";

export default function ProprietarioPage() {
  const pendingVisit = visits.find((visit) => visit.status === "Pendente") ?? visits[1];

  return (
    <div className="page-stack">
      <header className="page-header">
        <span className="eyebrow">Fluxo do Proprietario</span>
        <h1 className="page-title">Confirmacao elegante e sem friccao.</h1>
        <p className="page-subtitle">
          Esta versao simplificada foi desenhada para o proprietario responder rapido no celular,
          sem precisar navegar por telas complexas.
        </p>
      </header>

      <div className="detail-grid">
        <GlassPanel className="hero-card fade-up" tone="dark">
          <div className="info-row">
            <div className="info-pair">
              <span className="label">Nova solicitacao</span>
              <strong>{pendingVisit.propertyName}</strong>
            </div>
            <StatusPill value={pendingVisit.status} />
          </div>

          <div className="summary-grid">
            <span className="tag">Visitante: {pendingVisit.visitorName}</span>
            <span className="tag">Horario: {pendingVisit.scheduledFor}</span>
            <span className="tag">Canal: Link magico</span>
          </div>

          <div className="page-actions">
            <button className="primary-button" type="button">
              Aceitar Visita
            </button>
            <button className="secondary-button" type="button">
              Sugerir Nova Data
            </button>
          </div>
        </GlassPanel>

        <GlassPanel className="hero-card fade-up fade-up-delay-1" tone="warm">
          <SectionTitle title="Meus Imoveis" />
          <div className="list-block">
            {properties.slice(0, 2).map((property) => (
              <div key={property.slug} className="list-item">
                {property.name} | {property.address}
              </div>
            ))}
          </div>
          <Link className="ghost-button" href="/relatorios">
            Ver Relatorio Simplificado
          </Link>
        </GlassPanel>
      </div>
    </div>
  );
}
