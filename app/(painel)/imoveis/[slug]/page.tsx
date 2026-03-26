import Link from "next/link";
import { notFound } from "next/navigation";

import { GlassPanel } from "@/components/glass-panel";
import { ReportBars } from "@/components/report-bars";
import { SectionTitle } from "@/components/section-title";
import { StatusPill } from "@/components/status-pill";
import { VisitCard } from "@/components/visit-card";
import { getPropertyBySlug, reportBars, visits } from "@/data/mock-data";

type PropertyDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const relatedVisits = visits.filter((visit) => visit.propertySlug === property.slug);

  return (
    <div className="page-stack">
      <header className="page-header">
        <span className="eyebrow">Detalhe do Imovel</span>
        <h1 className="page-title">{property.name}</h1>
        <p className="page-subtitle">{property.summary}</p>

        <div className="page-actions">
          <Link className="primary-button" href="/visitas/nova">
            Agendar Nova Visita
          </Link>
          <Link className="secondary-button" href="/relatorios">
            Ver Diagnostico
          </Link>
        </div>
      </header>

      <div className="detail-grid">
        <GlassPanel className="hero-card fade-up">
          <img
            alt={`Capa do imovel ${property.name}`}
            height={760}
            src={property.cover}
            style={{ borderRadius: 24, width: "100%", height: "auto" }}
            width={640}
          />

          <div className="info-row">
            <div className="info-pair">
              <span className="label">{property.type}</span>
              <strong>{property.price}</strong>
            </div>
            <StatusPill value={property.interest} />
          </div>

          <div className="summary-grid">
            <span className="tag">{property.area} m2</span>
            <span className="tag">{property.bedrooms} quartos</span>
            <span className="tag">{property.bathrooms} banhos</span>
            <span className="tag">{property.parkingSpots} vagas</span>
            <span className="tag">Condominio {property.condoFee}</span>
          </div>
        </GlassPanel>

        <div className="page-stack">
          <GlassPanel className="hero-card fade-up fade-up-delay-1" tone="dark">
            <div className="info-pair">
              <span className="label">Endereco</span>
              <strong>{property.address}</strong>
              <p className="microcopy">
                {property.neighborhood}, {property.city}
              </p>
            </div>

            <div className="info-pair">
              <span className="label">Proprietario</span>
              <strong>{property.owner.name}</strong>
              <p className="microcopy">{property.owner.phone}</p>
            </div>
          </GlassPanel>

          <GlassPanel className="hero-card fade-up fade-up-delay-2" tone="warm">
            <SectionTitle title="Pontos Fortes" />
            <div className="list-block">
              {property.strengths.map((item) => (
                <div key={item} className="list-item">
                  {item}
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>
      </div>

      <SectionTitle
        description="Ultimas interacoes e leitura do historico de visita para este imovel."
        title="Visitas Relacionadas"
      />

      <div className="visit-list">
        {relatedVisits.map((visit) => (
          <VisitCard key={visit.id} visit={visit} />
        ))}
      </div>

      <div className="detail-grid">
        <GlassPanel className="hero-card fade-up" tone="dark">
          <SectionTitle title="Indicadores do Diagnostico" />
          <ReportBars bars={reportBars} />
        </GlassPanel>

        <GlassPanel className="hero-card fade-up fade-up-delay-1">
          <SectionTitle title="Oportunidades" />
          <div className="list-block">
            {property.opportunities.map((item) => (
              <div key={item} className="list-item">
                {item}
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
